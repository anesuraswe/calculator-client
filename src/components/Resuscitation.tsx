
import {
  Box,
  Heading,
  HStack,
  Text,
  VStack,
  SimpleGrid,
} from "@chakra-ui/react";

import { HeartPulse } from "lucide-react";
import { DRUGS_EDLIZ } from "../data/edlizData";

interface ResuscitationProps {
  weight: number | null;
}

const resuscitationDrugs = DRUGS_EDLIZ.filter(
  (drug) => drug.category === "resuscitation",
);

const Resuscitation = ({ weight }: ResuscitationProps) => {
  const validWeight =
    weight !== null &&
    Number.isFinite(weight) &&
    weight > 0;

  return (
    <Box
      bg="white"
      borderRadius="xl"
      border="1px solid"
      borderColor="gray.200"
      p={5}
      w="100%"
    >
      <VStack align="stretch" gap={5}>
        {/* Header */}
        <Box>
          <HStack gap={2}>
            <HeartPulse size={22} color="#DC2626" />
            <Heading size="md">Resuscitation</Heading>
          </HStack>

          <Text fontSize="sm" color="gray.500" mt={1}>
            Emergency paediatric medication reference
          </Text>
        </Box>

        {/* Patient weight */}
        <Box
          bg={validWeight ? "green.50" : "orange.50"}
          p={3}
          borderRadius="md"
        >
          <Text
            fontSize="sm"
            color={validWeight ? "green.700" : "orange.700"}
          >
            {validWeight
              ? `Patient weight: ${weight} kg`
              : "Enter valid patient details to calculate doses."}
          </Text>
        </Box>

        {/* Resuscitation medications */}
        {resuscitationDrugs.map((drug) => {
          const requiresReview =
            drug.id !== "adrenaline_arrest";

          const dose =
            !requiresReview &&
            validWeight &&
            weight !== null &&
            drug.doseMgKgPerDose !== undefined
              ? weight * drug.doseMgKgPerDose
              : null;

          const concentration = drug.stockConcentration;

          const volume =
            dose !== null &&
            concentration &&
            concentration.amountMg > 0 &&
            concentration.volumeMl > 0
              ? (dose * concentration.volumeMl) /
                concentration.amountMg
              : null;

          return (
            <Box
              key={drug.id}
              border="1px solid"
              borderColor="gray.200"
              borderRadius="lg"
              p={4}
            >
              <VStack align="stretch" gap={3}>
                {/* Medication name */}
                <Box>
                  <Heading size="sm" color="red.600">
                    {drug.name}
                  </Heading>

                  <Text fontSize="sm" color="gray.600" mt={1}>
                    {drug.indication}
                  </Text>
                </Box>

                {/* Formulation */}
                <Box>
                  <Text fontSize="xs" color="gray.500">
                    Formulation
                  </Text>

                  <Text fontSize="sm" fontWeight="medium">
                    {drug.formulation}
                  </Text>
                </Box>

                {/* Calculated results */}
                {requiresReview ? (
                  <Box bg="orange.50" p={3} borderRadius="md">
                    <Text fontSize="sm" color="orange.700">
                      Automatic calculation unavailable.
                      Dosing data requires clinical verification.
                    </Text>
                  </Box>
                ) : (
                  <SimpleGrid columns={2} gap={3}>
                    <Box bg="red.50" p={3} borderRadius="md">
                      <Text fontSize="xs" color="red.700">
                        Calculated dose
                      </Text>

                      <Heading size="lg" color="red.700">
                        {dose !== null
                          ? `${Number(dose.toFixed(4))} mg`
                          : "--"}
                      </Heading>
                    </Box>

                    <Box bg="green.50" p={3} borderRadius="md">
                      <Text fontSize="xs" color="green.700">
                        Calculated volume
                      </Text>

                      <Heading size="lg" color="green.700">
                        {volume !== null
                          ? `${Number(volume.toFixed(3))} mL`
                          : "--"}
                      </Heading>
                    </Box>
                  </SimpleGrid>
                )}

                {/* Frequency */}
                <Box>
                  <Text fontSize="xs" color="gray.500">
                    Frequency
                  </Text>

                  <Text fontSize="sm" fontWeight="medium">
                    {requiresReview
                      ? "Pending clinical verification"
                      : drug.frequency}
                  </Text>
                </Box>

                {/* Clinical notes */}
                <Box bg="gray.50" p={3} borderRadius="md">
                  <Text fontSize="xs" fontWeight="semibold" mb={1}>
                    Clinical notes
                  </Text>

                  <Text fontSize="sm" color="gray.600">
                    {requiresReview
                      ? "Refer to the approved local resuscitation protocol."
                      : drug.notes}
                  </Text>
                </Box>
              </VStack>
            </Box>
          );
        })}

        {/* Safety notice */}
        <Box bg="red.50" p={3} borderRadius="md">
          <Text fontSize="xs" color="red.700">
            Unvalidated clinical reference. Confirm all doses,
            maximum doses, concentrations, administration routes
            and intervals against approved resuscitation protocols
            before clinical use.
          </Text>
        </Box>
      </VStack>
    </Box>
  );
};

export default Resuscitation;
