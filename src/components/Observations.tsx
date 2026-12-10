import {
  Box,
  Heading,
  HStack,
  SimpleGrid,
  Text,
  VStack,
} from "@chakra-ui/react";

import { Activity, HeartPulse, Wind } from "lucide-react";
import { VITAL_SIGNS_EDLIZ } from "../data/edlizData";

interface ObservationsProps {
  ageMonths: number | null;
}

const Observations = ({ ageMonths }: ObservationsProps) => {
  const selectedRange =
    ageMonths === null
      ? undefined
      : VITAL_SIGNS_EDLIZ.find(
          (range) =>
            ageMonths >= range.minMonths && ageMonths < range.maxMonths,
        );

  if (ageMonths === null) {
    return (
      <Box py={6} textAlign="center">
        <Heading size="md" color="#123B4A">
          Patient information required
        </Heading>
        <Text fontSize="sm" color="#64748B" mt={2}>
          Enter the patient's date of birth in the patient form to view the
          relevant observation ranges.
        </Text>
      </Box>
    );
  }

  if (!selectedRange) {
    return (
      <Box py={6} textAlign="center">
        <Text fontSize="sm" color="#64748B">
          No observation reference range is available for this age in the
          supplied EDLIZ dataset.
        </Text>
      </Box>
    );
  }

  const observationCards = [
    {
      title: "Heart Rate",
      abbreviation: "HR",
      icon: HeartPulse,
      min: selectedRange.hrRangeBpm[0],
      max: selectedRange.hrRangeBpm[1],
      unit: "beats/min",
    },
    {
      title: "Respiratory Rate",
      abbreviation: "RR",
      icon: Wind,
      min: selectedRange.rrRangeBpm[0],
      max: selectedRange.rrRangeBpm[1],
      unit: "breaths/min",
    },
    {
      title: "Systolic BP",
      abbreviation: "SBP",
      icon: Activity,
      min: selectedRange.sbpRangeMmHg[0],
      max: selectedRange.sbpRangeMmHg[1],
      unit: "mmHg",
    },
  ];

  return (
    <Box id="observations" w="100%">
      <VStack align="stretch" gap={4}>
        <Box>
          <Text
            fontSize="2xs"
            color="#123B4A"
            fontWeight="bold"
            letterSpacing="widest"
          >
            CLINICAL REFERENCES
          </Text>

          <Heading size="lg" color="#123B4A" mt={1}>
            Observations
          </Heading>

          <Text fontSize="xs" color="#64748B" mt={1}>
            Paediatric vital sign reference ranges.
          </Text>
        </Box>

        {/* Patient age */}
        <Box
          borderWidth="1px"
          borderColor="border"
          borderRadius="lg"
          p={3}
          bg="#EAF7F0"
        >
          <HStack justify="space-between">
            <Text fontSize="xs" fontWeight="semibold" color="#315B50">
              Patient age
            </Text>

            <Text fontSize="xs" color="#123B4A" fontWeight="medium">
              {selectedRange.ageLabel}
            </Text>
          </HStack>
        </Box>

        {/* Vital sign cards */}
        <SimpleGrid columns={2} gap={2}>
          {observationCards.map((item) => {
            const Icon = item.icon;

            return (
              <Box
                key={item.abbreviation}
                borderWidth="1px"
                borderColor="#E2E8F0"
                borderRadius="lg"
                p={3}
                bg="bg"
                minW="0"
              >
                <HStack justify="space-between" mb={3}>
                  <Box bg="#EAF7F0" color="#128455" p={2} borderRadius="md">
                    <Icon size={17} />
                  </Box>

                  <Text fontSize="2xs" fontWeight="bold" color="#64748B">
                    {item.abbreviation}
                  </Text>
                </HStack>

                <Text fontSize="xs" color="#64748B">
                  {item.title}
                </Text>

                <Heading size="md" color="#123B4A" mt={1}>
                  {item.min}–{item.max}
                </Heading>

                <Text fontSize="2xs" color="#64748B" mt={1}>
                  {item.unit}
                </Text>
              </Box>
            );
          })}
        </SimpleGrid>

        {/* Fast breathing reference */}
        <Box
          p={3}
          borderWidth="1px"
          borderColor="#E2E8F0"
          borderRadius="lg"
          bg="#F7F9FB"
        >
          <Text fontSize="xs" fontWeight="semibold" color="#123B4A">
            Fast Breathing Cutoff
          </Text>

          <HStack align="baseline" gap={1} mt={1}>
            <Heading size="lg" color="#128455">
              {selectedRange.fastBreathingCutoff}
            </Heading>

            <Text fontSize="xs" color="#64748B">
              breaths/min
            </Text>
          </HStack>

          <Text fontSize="2xs" color="#64748B" mt={1}>
            Respiratory rate at or above this value meets the listed
            fast-breathing cutoff.
          </Text>
        </Box>

        <Text fontSize="2xs" color="fg.muted">
          Source: EDLIZ data supplied for this application. Interpret
          observations alongside the child's clinical condition.
        </Text>
      </VStack>
    </Box>
  );
};

export default Observations;
