
import { useState } from "react";
import {
  Box,
  Heading,
  HStack,
  Input,
  InputGroup,
  Text,
  VStack,
  SimpleGrid,
  Button,
} from "@chakra-ui/react";

import { Search, Syringe, ChevronDown, ChevronUp } from "lucide-react";
import { DRUGS_EDLIZ } from "../data/edlizData";

interface MedicationsProps {
  weight: number | null;
  ageMonths: number | null;
}

const medications = DRUGS_EDLIZ.filter(
  (drug) => drug.category === "medications",
);

// Enable individual drugs only after clinical validation.
const validatedDrugIds = new Set<string>();

const Medications = ({
  weight,
  ageMonths,
}: MedicationsProps) => {
  const [searchQuery, setSearchQuery] = useState("");
  const [expandedDrug, setExpandedDrug] = useState<string | null>(null);

  const validWeight =
    weight !== null &&
    Number.isFinite(weight) &&
    weight > 0;

  const filteredMedications = medications.filter((drug) => {
    const searchableText = [
      drug.name,
      drug.indication,
      drug.formulation,
      ...drug.tags,
    ]
      .join(" ")
      .toLowerCase();

    return searchableText.includes(
      searchQuery.trim().toLowerCase(),
    );
  });

  return (
    <Box
      bg="white"
      border="1px solid"
      borderColor="gray.200"
      borderRadius="xl"
      p={5}
      w="100%"
    >
      <VStack align="stretch" gap={5}>
        {/* Header */}
        <Box>
          <HStack gap={2}>
            <Syringe size={22} color="#15803D" />
            <Heading size="md">Medications</Heading>
          </HStack>

          <Text fontSize="sm" color="gray.500" mt={1}>
            Paediatric medication and dosage reference
          </Text>
        </Box>

        {/* Patient information */}
        <Box bg="green.50" p={3} borderRadius="md">
          <SimpleGrid columns={2} gap={3}>
            <Box>
              <Text fontSize="xs" color="green.700">
                Patient weight
              </Text>

              <Text fontWeight="semibold" color="green.800">
                {validWeight ? `${weight} kg` : "--"}
              </Text>
            </Box>

            <Box>
              <Text fontSize="xs" color="green.700">
                Patient age
              </Text>

              <Text fontWeight="semibold" color="green.800">
                {ageMonths !== null
                  ? `${Math.floor(ageMonths / 12)}y ${ageMonths % 12}m`
                  : "--"}
              </Text>
            </Box>
          </SimpleGrid>
        </Box>

        {/* Medication search */}
        <InputGroup startElement={<Search size={18} />}>
          <Input
            placeholder="Search medication or indication..."
            value={searchQuery}
            onChange={(event) =>
              setSearchQuery(event.target.value)
            }
            borderRadius="lg"
          />
        </InputGroup>

        <Text fontSize="xs" color="gray.500">
          {filteredMedications.length} medication(s) found
        </Text>

        {/* Medication list */}
        {filteredMedications.map((drug) => {
          const isExpanded = expandedDrug === drug.id;

          const ageRestricted =
            drug.minAgeMonths !== undefined &&
            (ageMonths === null ||
              ageMonths < drug.minAgeMonths);

          const clinicallyValidated =
            validatedDrugIds.has(drug.id);

          const canCalculate =
            clinicallyValidated &&
            validWeight &&
            ageMonths !== null &&
            !ageRestricted;

          const dose =
            canCalculate &&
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
              overflow="hidden"
            >
              {/* Medication heading */}
              <Button
                w="100%"
                h="auto"
                p={4}
                variant="ghost"
                borderRadius="none"
                whiteSpace="normal"
                onClick={() =>
                  setExpandedDrug(
                    isExpanded ? null : drug.id,
                  )
                }
                aria-expanded={isExpanded}
              >
                <HStack
                  w="100%"
                  justify="space-between"
                  align="center"
                >
                  <Box textAlign="left">
                    <Text fontWeight="semibold" color="green.700">
                      {drug.name}
                    </Text>

                    <Text
                      fontSize="xs"
                      fontWeight="normal"
                      color="gray.500"
                      mt={1}
                    >
                      {drug.indication}
                    </Text>
                  </Box>

                  {isExpanded ? (
                    <ChevronUp size={18} />
                  ) : (
                    <ChevronDown size={18} />
                  )}
                </HStack>
              </Button>

              {/* Expanded medication details */}
              {isExpanded && (
                <VStack
                  align="stretch"
                  gap={4}
                  p={4}
                  borderTop="1px solid"
                  borderColor="gray.200"
                >
                  <Box>
                    <Text fontSize="xs" color="gray.500">
                      Formulation
                    </Text>

                    <Text fontSize="sm" fontWeight="medium">
                      {drug.formulation}
                    </Text>
                  </Box>

                  {/* Age restriction */}
                  {ageRestricted && (
                    <Box bg="red.50" p={3} borderRadius="md">
                      <Text fontSize="sm" color="red.700">
                        Minimum age in dataset:{" "}
                        {drug.minAgeMonths} months.
                        Confirm patient eligibility.
                      </Text>
                    </Box>
                  )}

                  {/* Validation warning */}
                  {!clinicallyValidated && (
                    <Box bg="orange.50" p={3} borderRadius="md">
                      <Text fontSize="sm" color="orange.700">
                        Automatic dosing is disabled pending
                        clinical validation.
                      </Text>
                    </Box>
                  )}

                  {/* Calculated dose and volume */}
                  <SimpleGrid columns={2} gap={3}>
                    <Box bg="green.50" p={3} borderRadius="md">
                      <Text fontSize="xs" color="green.700">
                        Calculated dose
                      </Text>

                      <Heading size="lg" color="green.800">
                        {dose !== null
                          ? `${Number(dose.toFixed(2))} mg`
                          : "--"}
                      </Heading>
                    </Box>

                    <Box bg="blue.50" p={3} borderRadius="md">
                      <Text fontSize="xs" color="blue.700">
                        Calculated volume
                      </Text>

                      <Heading size="lg" color="blue.800">
                        {volume !== null
                          ? `${Number(volume.toFixed(3))} mL`
                          : "--"}
                      </Heading>
                    </Box>
                  </SimpleGrid>

                  {/* Frequency */}
                  <Box>
                    <Text fontSize="xs" color="gray.500">
                      Frequency
                    </Text>

                    <Text fontSize="sm" fontWeight="medium">
                      {clinicallyValidated
                        ? drug.frequency
                        : "Pending clinical verification"}
                    </Text>
                  </Box>

                  {/* Weight-band availability */}
                  {drug.weightBands &&
                    drug.weightBands.length > 0 && (
                      <Box bg="gray.50" p={3} borderRadius="md">
                        <Text fontSize="sm" fontWeight="semibold">
                          Weight-band reference
                        </Text>

                        <Text fontSize="xs" color="gray.600" mt={1}>
                          {drug.weightBands.length} weight bands
                          available in the source dataset.
                          Verify before applying.
                        </Text>
                      </Box>
                    )}

                  {/* Clinical notes */}
                  <Box bg="gray.50" p={3} borderRadius="md">
                    <Text fontSize="xs" fontWeight="semibold" mb={1}>
                      Clinical notes
                    </Text>

                    <Text fontSize="sm" color="gray.600">
                      {clinicallyValidated
                        ? drug.notes
                        : "Consult the approved medication protocol."}
                    </Text>
                  </Box>
                </VStack>
              )}
            </Box>
          );
        })}

        {/* Empty search results */}
        {filteredMedications.length === 0 && (
          <Box py={6} textAlign="center">
            <Text fontWeight="medium">
              No medications found
            </Text>

            <Text fontSize="sm" color="gray.500">
              Try another medication name or indication.
            </Text>
          </Box>
        )}

        {/* Safety notice */}
        <Text fontSize="xs" color="red.600">
          Clinical reference only. Medication doses, age
          restrictions, maximum doses and concentrations
          require professional validation.
        </Text>
      </VStack>
    </Box>
  );
};

export default Medications;
