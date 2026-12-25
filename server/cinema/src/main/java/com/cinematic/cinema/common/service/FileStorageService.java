package com.cinematic.cinema.common.service;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.nio.file.StandardCopyOption;
import java.util.List;
import java.util.Objects;
import java.util.UUID;
import java.util.stream.Collectors;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.util.StringUtils;
import org.springframework.web.multipart.MultipartFile;

@Service
public class FileStorageService {
    private final Path uploadPath;
    private static final List<String> ALLOWED_TYPES = List.of(
            "image/jpeg", "image/jpg", "image/png", "image/webp");

    public FileStorageService(@Value("${app.upload-dir}") String uploadDir) {
        this.uploadPath = Paths.get(uploadDir).toAbsolutePath().normalize();
        try {
            Files.createDirectories(this.uploadPath);
        } catch (IOException e) {
            throw new RuntimeException("Could not create upload directory", e);
        }
    }

    // single file upload without dir
    public String storeFile(MultipartFile file) {
        return storeFile(file, null);
    }

    // single file upload with dir
    public String storeFile(MultipartFile file, String dir) {
        if(file == null || file.isEmpty()) {
            throw new IllegalArgumentException("File can't be empty");
        }

        String contentType = file.getContentType();
        if(!ALLOWED_TYPES.contains(contentType)) {
            throw new IllegalArgumentException("File type not allowed : " + contentType);
        }

        // keep original extension, replace name with UUID
        String originalName = StringUtils.cleanPath(Objects.requireNonNull(file.getOriginalFilename()));
        String fileExtension = "";
        int dotIndex = originalName.lastIndexOf('.');
        if(dotIndex > 0) {
            fileExtension = originalName.substring(dotIndex);
        }
        
        String uniqueName = UUID.randomUUID() + fileExtension;
        boolean hasDir = dir != null && !dir.isBlank();
        Path targetDir = hasDir
                ? this.uploadPath.resolve(dir).normalize()
                : this.uploadPath;

        try {
            Files.createDirectories(targetDir);
            Path targetPath = targetDir.resolve(uniqueName);
            Files.copy(file.getInputStream(), targetPath, StandardCopyOption.REPLACE_EXISTING);
        } catch (IOException ex) {
            throw new RuntimeException("Failed to store file " + uniqueName, ex);
        }

        return uniqueName;
    }

    // multiple file upload without dir
    public List<String> storeFiles(List<MultipartFile> files) {
        return storeFiles(files, null);
    }

    // multiple file upload with dir
    public List<String> storeFiles(List<MultipartFile> files, String dir) {
        if(files == null || files.isEmpty()) {
            throw new IllegalArgumentException("Files can't be empty");
        }

        return files.stream()
                .map(file -> storeFile(file, dir))
                .collect(Collectors.toList());
    }

    // delete file
    public void deleteFile(String fileName) {
        deleteFile(fileName, null);
    }

    public void deleteFile(String fileName, String dir) {
        if (fileName == null || fileName.isBlank()) {
            return;
        }
        boolean hasDir = dir != null && !dir.isBlank();
        Path targetPath = hasDir
                ? this.uploadPath.resolve(dir).resolve(fileName).normalize()
                : this.uploadPath.resolve(fileName).normalize();
        try {
            Files.deleteIfExists(targetPath);
        } catch (IOException ex) {
            throw new RuntimeException("Failed to delete file " + fileName, ex);
        }
    }
}
