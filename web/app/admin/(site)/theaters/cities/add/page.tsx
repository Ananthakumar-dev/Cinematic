"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import citySchema, { CityFormInput } from "@/schema/city";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import countries, { Country } from "@/lib/country";
import { addCity } from "@/actions/city";
import { useRouter } from "next/navigation";

export default function Page() {
  const router = useRouter();
  const form = useForm<CityFormInput>({
    resolver: zodResolver(citySchema),
    defaultValues: {
      name: "",
      slug: "",
      state: "",
      country: "",
      icon: undefined,
    },
  });

  const onSubmit = async (data: CityFormInput) => {
    try {
      const result = await addCity(data);

      if (!result.success) {
        toast.error(result.message || "Something went wrong");
        return;
      }

      toast.success("City added successfully");
      router.push("/admin/theaters/cities");
    } catch (error: any) {
      toast.error(error?.message || "Failed to add city");
    }
  };

  return (
    <Card className="mx-auto w-full sm:max-w-md">
      <CardHeader>
        <CardTitle>Add Cities</CardTitle>
        <CardDescription>
          Add cities where theaters and shows operate.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form id="add-cities" onSubmit={form.handleSubmit(onSubmit)}>
          <FieldGroup>
            <Controller
              name="name"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor="form-city-name">City Name</FieldLabel>
                  <Input
                    {...field}
                    id="form-city-name"
                    aria-invalid={fieldState.invalid}
                    placeholder="Enter Name"
                    autoComplete="off"
                  />
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />

            <Controller
              name="slug"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor="form-city-slug">Slug</FieldLabel>
                  <Input
                    {...field}
                    id="form-city-slug"
                    aria-invalid={fieldState.invalid}
                    placeholder="Slug Name Autofills from City Name"
                    autoComplete="off"
                  />
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />

            <Controller
              name="state"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor="form-state">State</FieldLabel>
                  <Input
                    {...field}
                    id="form-state"
                    aria-invalid={fieldState.invalid}
                    placeholder="Enter State"
                    autoComplete="off"
                  />
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />

            <Controller
              name="country"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor="form-country">Country</FieldLabel>
                  <Select
                    name={field.name}
                    value={field.value}
                    onValueChange={field.onChange}
                  >
                    <SelectTrigger
                      id="form-country"
                      aria-invalid={fieldState.invalid}
                      className="min-w-30"
                    >
                      <SelectValue placeholder="Select" />
                    </SelectTrigger>
                    <SelectContent>
                      {countries.map((country: Country) => (
                        <SelectItem key={country.value} value={country.value}>
                          {country.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />

            <Controller
              name="icon"
              control={form.control}
              render={({
                field: { name, onBlur, onChange, ref, disabled },
                fieldState,
              }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor="form-icon">Icon</FieldLabel>
                  <Input
                    name={name}
                    ref={ref}
                    disabled={disabled}
                    onBlur={onBlur}
                    type="file"
                    id="form-icon"
                    accept="image/jpeg,image/jpg,image/png"
                    aria-invalid={fieldState.invalid}
                    onChange={(e) => onChange(e.target.files?.[0])}
                  />
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />
          </FieldGroup>
        </form>
      </CardContent>
      <CardFooter>
        <Field orientation="horizontal">
          <Button type="button" variant="outline" onClick={() => form.reset()}>
            Reset
          </Button>
          <Button type="submit" form="add-cities">
            Submit
          </Button>
        </Field>
      </CardFooter>
    </Card>
  );
}
