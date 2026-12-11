import {
  Box,
  Heading,
  HStack,
  SimpleGrid,
  Text,
  VStack,
} from "@chakra-ui/react";

import { VITAL_SIGNS_EDLIZ } from "../data/edlizData";
import { OBSERVATION_CONFIG } from "../data/observationConfig";

import ObservationCard from "./ObservationCard";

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

  return (
    <Box id="observations" w="100%">
      <VStack align="stretch" gap={4}>
        {/* Section heading */}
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

        {/* Missing patient information */}
        {ageMonths === null ? (
          <Box py={6} px={3} textAlign="center" bg="#F7F9FB" borderRadius="lg">
            <Heading size="sm" color="#123B4A">
              Patient information required
            </Heading>

            <Text fontSize="sm" color="#64748B" mt={2}>
              Enter the patient's date of birth to view the relevant observation
              ranges.
            </Text>
          </Box>
        ) : !selectedRange ? (
          /* Unsupported age range */
          <Box
            p={4}
            bg="orange.50"
            borderRadius="lg"
            borderWidth="1px"
            borderColor="orange.200"
          >
            <Text fontSize="sm" color="orange.800">
              No observation reference range is available for this age in the
              supplied EDLIZ dataset.
            </Text>
          </Box>
        ) : (
          <>
            {/* Patient age group */}
            <Box
              borderWidth="1px"
              borderColor="#CDE7D9"
              borderRadius="lg"
              p={3}
              bg="#EAF7F0"
            >
              <HStack justify="space-between">
                <Text fontSize="xs" fontWeight="semibold" color="#315B50">
                  Patient age group
                </Text>

                <Text fontSize="xs" color="#123B4A" fontWeight="medium">
                  {selectedRange.ageLabel}
                </Text>
              </HStack>
            </Box>

            {/* Observation cards */}
            <VStack align="stretch" gap={2}>
              <SimpleGrid gap={2} columns={{ base: 1, sm: 2 }}>
                {OBSERVATION_CONFIG.map((observation) => (
                  <ObservationCard
                    key={observation.id}
                    observation={observation}
                    value={observation.getValue(selectedRange)}
                  />
                ))}
              </SimpleGrid>
            </VStack>

            {/* Clinical interpretation */}
            <Box
              bg="#F0F9FF"
              borderRadius="lg"
              borderWidth="1px"
              borderColor="#BAE6FD"
              p={3}
            >
              <Text fontSize="xs" color="#0369A1" fontWeight="semibold" mb={1}>
                Clinical Note
              </Text>

              <Text fontSize="xs" color="#475569" lineHeight="1.6">
                Respiratory rate at or above the listed fast-breathing cutoff
                meets the reference threshold. Interpret observations alongside
                the child's clinical condition.
              </Text>
            </Box>

            {/* Source reference */}
            <Text fontSize="2xs" color="fg.muted">
              Source: EDLIZ data supplied for this application.
            </Text>
          </>
        )}
      </VStack>
    </Box>
  );
};

export default Observations;
