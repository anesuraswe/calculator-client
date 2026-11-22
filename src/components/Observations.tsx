
import { useState } from "react";
import {
  Box,
  Heading,
  HStack,
  NativeSelect,
  SimpleGrid,
  Text,
  VStack,
} from "@chakra-ui/react";

import { Activity, HeartPulse, Wind } from "lucide-react";
import { observationRanges } from "../data/observations";

const Observations = () => {
  const [selectedAge, setSelectedAge] = useState("1-year");

  const selectedRange = observationRanges.find(
    (item) => item.id === selectedAge
  );

  if (!selectedRange) return null;

  const observationCards = [
    {
      title: "Heart Rate",
      abbreviation: "HR",
      icon: HeartPulse,
      min: selectedRange.heartRate.min,
      max: selectedRange.heartRate.max,
      unit: "beats/min",
    },
    {
      title: "Respiratory Rate",
      abbreviation: "RR",
      icon: Wind,
      min: selectedRange.respiratoryRate.min,
      max: selectedRange.respiratoryRate.max,
      unit: "breaths/min",
    },
    {
      title: "Systolic BP",
      abbreviation: "SBP",
      icon: Activity,
      min: selectedRange.systolicBP.min,
      max: selectedRange.systolicBP.max,
      unit: "mmHg",
    },
  ];

  return (
    <Box id="observations" w="100%">
      <VStack align="stretch" gap={4}>
        {/* Compact heading */}
        <Box>
          <Text
            fontSize="2xs"
            color="fg.muted"
            fontWeight="bold"
            letterSpacing="widest"
          >
            CLINICAL REFERENCES
          </Text>

          <Heading size="lg" mt={1}>
            Observations
          </Heading>

          <Text fontSize="xs" color="fg.muted" mt={1}>
            Paediatric vital sign reference ranges.
          </Text>
        </Box>

        {/* Compact age selector */}
        <Box
          borderWidth="1px"
          borderColor="border"
          borderRadius="lg"
          p={3}
          bg="bg"
        >
          <HStack justify="space-between" mb={2}>
            <Text fontSize="xs" fontWeight="semibold">
              Age reference
            </Text>

            <Text fontSize="xs" color="fg.muted">
              {selectedRange.ageLabel}
            </Text>
          </HStack>

          <NativeSelect.Root size="sm">
            <NativeSelect.Field
              value={selectedAge}
              onChange={(event) => setSelectedAge(event.target.value)}
            >
              {observationRanges.map((range) => (
                <option key={range.id} value={range.id}>
                  {range.ageLabel}
                </option>
              ))}
            </NativeSelect.Field>

            <NativeSelect.Indicator />
          </NativeSelect.Root>
        </Box>

        {/* Two cards per row */}
        <SimpleGrid columns={2} gap={2}>
          {observationCards.map((item) => {
            const Icon = item.icon;

            return (
              <Box
                key={item.abbreviation}
                borderWidth="1px"
                borderColor="border"
                borderRadius="lg"
                p={3}
                bg="bg"
                minW="0"
              >
                <VStack align="stretch" gap={3}>
                  <HStack justify="space-between">
                    <Box bg="bg.muted" p={2} borderRadius="md">
                      <Icon size={17} />
                    </Box>

                    <Text
                      fontSize="2xs"
                      color="fg.muted"
                      fontWeight="bold"
                    >
                      {item.abbreviation}
                    </Text>
                  </HStack>

                  <Box>
                    <Text
                      fontSize="xs"
                      color="fg.muted"
                      lineHeight="short"
                      minH="32px"
                    >
                      {item.title}
                    </Text>

                    <Heading size="lg" mt={1} whiteSpace="nowrap">
                      {item.min}–{item.max}
                    </Heading>

                    <Text fontSize="2xs" color="fg.muted" mt={1}>
                      {item.unit}
                    </Text>
                  </Box>
                </VStack>
              </Box>
            );
          })}
        </SimpleGrid>

        {/* Compact clinical note */}
        <Box
          borderWidth="1px"
          borderColor="border"
          borderRadius="lg"
          p={3}
          bg="bg.muted"
        >
          <Text fontSize="xs" fontWeight="semibold" mb={1}>
            Clinical note
          </Text>

          <Text fontSize="xs" color="fg.muted" lineHeight="1.6">
            Reference ranges are not diagnostic thresholds. Interpret
            observations alongside the child's clinical condition and
            repeated measurements.
          </Text>
        </Box>

        <Text fontSize="2xs" color="fg.muted">
          Source: Royal Children's Hospital Melbourne — Acceptable ranges
          for physiological variables.
        </Text>
      </VStack>
    </Box>
  );
};

export default Observations;
