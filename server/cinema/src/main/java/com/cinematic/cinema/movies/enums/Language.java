package com.cinematic.cinema.movies.enums;

public enum Language {
    TAMIL {
        @Override
        public String getLanguage() {
            return "Tamil";
        }
    },
    ENGLISH {
        @Override
        public String getLanguage() {
            return "English";
        }
    },
    MALAYALAM {
        @Override
        public String getLanguage() {
            return "Malayalam";
        }
    },
    HINDI {
        @Override
        public String getLanguage() {
            return "Hindi";
        }
    },
    TELUGU {
        @Override
        public String getLanguage() {
            return "Telugu";
        }
    },
    KANNADA {
        @Override
        public String getLanguage() {
            return "Kannada";
        }
    };
    public abstract String getLanguage();
}
