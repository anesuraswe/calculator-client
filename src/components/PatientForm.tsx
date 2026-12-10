import { useEffect, useState, type FormEvent } from "react";
import {
  Box,
  Button,
  Field,
  Grid,
  Heading,
  Input,
  Text,
} from "@chakra-ui/react";
import type { PatientDetails } from "../types/patient";

interface PatientFormProps {
  onSubmit: (patient: PatientDetails) => void;
  onChange: (patient: PatientDetails | null) => void;
}

const PatientForm = ({ onSubmit, onChange }: PatientFormProps) => {
  const [dateOfBirth, setDateOfBirth] = useState("");
  const [weight, setWeight] = useState("");
  const [height, setHeight] = useState("");

  const [error, setError] = useState("");

  useEffect(() => {
  const parsedWeight = Number(weight);
  const parsedHeight = Number(height);

  const isValid =
    dateOfBirth !== "" &&
    new Date(dateOfBirth) <= new Date() &&
    weight !== "" &&
    parsedWeight > 0 &&
    (height === "" || parsedHeight > 0);

  if (isValid) {
    onChange({
      dateOfBirth,
      weight: parsedWeight,
      ...(height !== "" ? { height: parsedHeight } : {}),
    });
  } else {
    onChange(null);
  }
}, [dateOfBirth, weight, height, onChange]);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const dob = new Date(`${dateOfBirth}T00:00:00`);
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    if (!dateOfBirth || Number.isNaN(dob.getTime()) || dob > today) {
      setError("Enter a valid date of birth.");
      return;
    }
    

    const parsedWeight = Number(weight);
    const parsedHeight = height ? Number(height) : undefined;

    if (!weight || !Number.isFinite(parsedWeight) || parsedWeight <= 0) {
      setError("Enter a valid weight.");
      return;
    }

    if (
      height &&
      (parsedHeight === undefined ||
        !Number.isFinite(parsedHeight) ||
        parsedHeight <= 0)
    ) {
      setError("Enter a valid height.");
      return;
    }

    setError("");

    onSubmit({
      dateOfBirth,
      weight: parsedWeight,
      height: parsedHeight,
    });
  };
  const handleClear = () => {
      setDateOfBirth("");
      setWeight("");
      setHeight("");
      setError("");
    };

  return (
    <form onSubmit={handleSubmit}>
      <Box
        as="form"
        p={{ base: 3, md: 4 }}
        borderWidth="1px"
        borderColor="border"
        borderRadius="lg"
        bg="#EAF7F0"
      >
        <Box mb={3}>
          <Heading size="sm" color="#128455">
            Patient Information
          </Heading>
          <Text fontSize="xs" color="#475569" mt={1}>
            Enter basic patient details to personalise calculations.
          </Text>
        </Box>

        <Grid
          templateColumns={{ base: "1fr", md: "1.2fr 1fr 1fr auto" }}
          gap={3}
          alignItems="end"
        >
          <Field.Root required>
            <Field.Label fontSize="xs" color="#315B50">
              Date of Birth
            </Field.Label>
            <Input
              type="date"
              size="sm"
              borderColor="#CBD5E1"
              color="#123B4A"
              value={dateOfBirth}
              onChange={(e) => setDateOfBirth(e.target.value)}
            />
          </Field.Root>

          <Field.Root required>
            <Field.Label fontSize="xs" color="#315B50">
              Weight (kg)
            </Field.Label>
            <Input
              type="number"
              size="sm"
              borderColor="#CBD5E1"
              color="#123B4A"
              min="0"
              step="0.01"
              placeholder="e.g. 12.5"
              value={weight}
              onChange={(e) => setWeight(e.target.value)}
            />
          </Field.Root>

          <Field.Root>
            <Field.Label fontSize="xs" color="#315B50">
              Height (cm)
            </Field.Label>
            <Input
              type="number"
              size="sm"
              borderColor="#CBD5E1"
              color="#123B4A"
              min="0"
              step="0.1"
              placeholder="Optional"
              value={height}
              onChange={(e) => setHeight(e.target.value)}
            />
          </Field.Root>

          <Button
            type="button"
            size="sm"
            px={5}
            backgroundColor="red.500"
            onClick={handleClear}
          >
            Clear
          </Button>
        </Grid>

        {error && (
          <Text color="red.500" fontSize="xs" mt={2}>
            {error}
          </Text>
        )}
      </Box>
    </form>
  );
};

export default PatientForm;
