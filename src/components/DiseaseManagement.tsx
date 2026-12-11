import { useState, useEffect } from "react";
import {
  Box,
  Button,
  Heading,
  HStack,
  Input,
  InputGroup,
  SimpleGrid,
  Text,
  VStack,
} from "@chakra-ui/react";

import { Stethoscope, Search, ChevronDown, ChevronUp } from "lucide-react";

import { EDLIZ_DISEASE_DATASET } from "../data/edlizDiseaseData";
import {
  getMatchingWeightBand,
  getAgeInDays,
  calculateMedicationDose,
} from "../utils/diseaseCalculations";
import { DISEASE_TREATMENT_RULES } from "../data/diseaseTreatmentRules";
import { DISEASE_VALIDATION } from "../data/diseaseValidation";
import { matchesSearch } from "../utils/calculatorSearch";

interface DiseaseManagementProps {
  weight: number | null;
  ageMonths: number | null;
  height?: number | null;
  dateOfBirth?: string | null;
  globalSearchQuery?: string;
}

const DiseaseManagement = ({
  weight,
  ageMonths,
  height,
  dateOfBirth,
  globalSearchQuery = "",
}: DiseaseManagementProps) => {
  const [searchQuery, setSearchQuery] = useState(globalSearchQuery);

  const [selectedCategory, setSelectedCategory] = useState("all");

  const [expandedDisease, setExpandedDisease] = useState<string | null>(null);

  useEffect(() => {
    setSearchQuery(globalSearchQuery);
    setSelectedCategory("all");
    setExpandedDisease(null);
  }, [globalSearchQuery]);

  const ageDays = getAgeInDays(dateOfBirth);

  // Extract unique disease categories
  const categories = [
    ...new Set(EDLIZ_DISEASE_DATASET.map((entry) => entry.category)),
  ];

  // Filter diseases
  const filteredDiseases = EDLIZ_DISEASE_DATASET.filter(
  (entry) => {
    const matchesQuery = matchesSearch(
      [
        entry.disease,
        entry.category,
        entry.clinicalSigns,
        entry.firstLineTreatment,
      ],
      searchQuery,
    );

    const matchesCategory =
      selectedCategory === "all" ||
      entry.category === selectedCategory;

    return matchesQuery && matchesCategory;
  },
);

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
            <Stethoscope size={22} color="#15803D" />

            <Heading size="md">Disease Management</Heading>
          </HStack>

          <Text fontSize="sm" color="gray.500" mt={1}>
            Paediatric disease-specific clinical references
          </Text>
        </Box>

        {/* Patient information */}
        <Box bg="green.50" p={3} borderRadius="md">
          <SimpleGrid columns={3} gap={3}>
            <Box>
              <Text fontSize="xs" color="green.700">
                Age
              </Text>

              <Text fontWeight="semibold" color="green.800">
                {ageDays !== null && ageDays < 28
                  ? `${ageDays} day${ageDays === 1 ? "" : "s"}`
                  : ageMonths !== null
                    ? `${Math.floor(ageMonths / 12)}y ${ageMonths % 12}m`
                    : "--"}
              </Text>
            </Box>

            <Box>
              <Text fontSize="xs" color="green.700">
                Weight
              </Text>

              <Text fontWeight="semibold" color="green.800">
                {weight !== null ? `${weight} kg` : "--"}
              </Text>
            </Box>

            <Box>
              <Text fontSize="xs" color="green.700">
                Height
              </Text>

              <Text fontWeight="semibold" color="green.800">
                {height != null ? `${height} cm` : "--"}
              </Text>
            </Box>
          </SimpleGrid>
        </Box>

        {/* Disease search */}
        <InputGroup startElement={<Search size={18} />}>
          <Input
            placeholder="Search disease or clinical signs..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            borderRadius="lg"
            size="sm"
          />
        </InputGroup>

        {/* Category filters */}
        <Box>
          <Text fontSize="sm" fontWeight="medium" mb={2}>
            Disease Categories
          </Text>

          <HStack wrap="wrap" gap={2}>
            <Button
              size="xs"
              colorPalette="green"
              variant={selectedCategory === "all" ? "solid" : "outline"}
              onClick={() => setSelectedCategory("all")}
            >
              All
            </Button>

            {categories.map((category) => (
              <Button
                key={category}
                size="xs"
                colorPalette="green"
                whiteSpace="normal"
                h="auto"
                py={2}
                variant={selectedCategory === category ? "solid" : "outline"}
                onClick={() => setSelectedCategory(category)}
              >
                {category}
              </Button>
            ))}
          </HStack>
        </Box>

        {/* Results count */}
        <Text fontSize="xs" color="gray.500">
          Showing {filteredDiseases.length} of {EDLIZ_DISEASE_DATASET.length}{" "}
          disease protocols
        </Text>

        {/* Disease cards */}
        {filteredDiseases.map((entry) => {
          const isExpanded = expandedDisease === entry.disease;

          const matchingBand = getMatchingWeightBand(weight, entry.weightBands);
          const validation = DISEASE_VALIDATION.find(
            (item) => item.disease === entry.disease,
          );

          const isVerified = validation?.status === "verified";
          const treatmentRules = DISEASE_TREATMENT_RULES[entry.disease] ?? [];

          const calculatedTreatments = treatmentRules.map((rule) => ({
            rule,
            result: isVerified
              ? calculateMedicationDose(weight, ageMonths, rule)
              : null,
          }));

          return (
            <Box
              key={entry.disease}
              border="1px solid"
              borderColor={isExpanded ? "green.300" : "gray.200"}
              borderRadius="lg"
              overflow="hidden"
            >
              {/* Card header */}
              <Button
                variant="ghost"
                w="100%"
                h="auto"
                p={4}
                borderRadius={0}
                justifyContent="space-between"
                whiteSpace="normal"
                textAlign="left"
                aria-expanded={isExpanded}
                bg={isExpanded ? "green.50" : "white"}
                _hover={{ bg: "green.50" }}
                onClick={() =>
                  setExpandedDisease(isExpanded ? null : entry.disease)
                }
              >
                <Box flex={1}>
                  <Text fontSize="xs" color="gray.500" fontWeight="normal">
                    {entry.category}
                  </Text>

                  <Text
                    fontSize="sm"
                    fontWeight="semibold"
                    color="green.800"
                    mt={1}
                  >
                    {entry.disease}
                  </Text>
                </Box>

                {isExpanded ? (
                  <ChevronUp size={18} />
                ) : (
                  <ChevronDown size={18} />
                )}
              </Button>

              {/* Expanded disease information */}
              {isExpanded && (
                <VStack
                  align="stretch"
                  gap={4}
                  p={4}
                  borderTop="1px solid"
                  borderColor="gray.200"
                >
                  {/* Clinical signs */}
                  <Box>
                    <Text
                      fontSize="xs"
                      fontWeight="semibold"
                      color="gray.500"
                      mb={1}
                    >
                      CLINICAL SIGNS
                    </Text>

                    <Text fontSize="sm">{entry.clinicalSigns}</Text>
                  </Box>

                  {/* Treatment reference */}
                  <Box bg="green.50" p={3} borderRadius="md">
                    <Text fontSize="xs" color="green.700" mb={1}>
                      DATASET TREATMENT REFERENCE
                    </Text>

                    <Text fontSize="sm" fontWeight="semibold" color="green.800">
                      {entry.firstLineTreatment}
                    </Text>

                    <Text fontSize="xs" color="green.700" mt={2}>
                      Unverified source entry — not a patient-specific
                      prescription.
                    </Text>
                  </Box>

                  {/* Weight-band availability */}
                  {/* Patient-specific weight band */}
                  <Box bg="blue.50" borderRadius="md" p={3}>
                    <Text
                      fontSize="xs"
                      fontWeight="semibold"
                      color="blue.700"
                      mb={2}
                    >
                      PATIENT WEIGHT BAND
                    </Text>

                    {weight === null ||
                    !Number.isFinite(weight) ||
                    weight <= 0 ? (
                      <Text fontSize="sm" color="blue.800">
                        Enter valid patient weight to find the applicable
                        reference band.
                      </Text>
                    ) : entry.weightBands.length === 0 ? (
                      <Text fontSize="sm" color="blue.800">
                        This protocol does not contain predefined weight bands.
                      </Text>
                    ) : matchingBand ? (
                      <VStack align="stretch" gap={3}>
                        <SimpleGrid columns={2} gap={3}>
                          <Box>
                            <Text fontSize="xs" color="blue.700">
                              Patient Weight
                            </Text>

                            <Text fontWeight="bold" color="blue.900">
                              {weight} kg
                            </Text>
                          </Box>

                          <Box>
                            <Text fontSize="xs" color="blue.700">
                              Matched Weight Band
                            </Text>

                            <Text fontWeight="bold" color="blue.900">
                              {matchingBand.weightBracket}
                            </Text>
                          </Box>
                        </SimpleGrid>

                        <Text fontSize="xs" color="blue.700">
                          Reference band matched. Treatment eligibility and
                          dosage require clinical verification.
                        </Text>
                      </VStack>
                    ) : (
                      <Text fontSize="sm" color="orange.700">
                        No matching weight band found for this patient.
                      </Text>
                    )}
                  </Box>

                  {/* Calculation status */}

                  {/* Treatment information */}
                  <Box>
                    <Heading size="sm" color="#123B4A" mb={3}>
                      Treatment Information
                    </Heading>

                    <Text fontSize="xs" color="orange.700" mb={3}>
                      Unverified dataset references — not a patient-specific
                      prescription.
                    </Text>

                    <SimpleGrid columns={{ base: 1, sm: 2 }} gap={3}>
                      {/* Dosage rule */}
                      <Box bg="gray.50" p={3} borderRadius="md">
                        <Text fontSize="xs" color="gray.500">
                          Reference Dosage Rule
                        </Text>

                        <Text fontSize="sm" fontWeight="medium">
                          {entry.doseMgKg}
                        </Text>
                      </Box>

                      {/* Frequency */}
                      <Box bg="gray.50" p={3} borderRadius="md">
                        <Text fontSize="xs" color="gray.500">
                          Frequency
                        </Text>

                        <Text fontSize="sm" fontWeight="medium">
                          {entry.frequency}
                        </Text>
                      </Box>

                      {/* Duration */}
                      <Box bg="gray.50" p={3} borderRadius="md">
                        <Text fontSize="xs" color="gray.500">
                          Treatment Duration
                        </Text>

                        <Text fontSize="sm" fontWeight="medium">
                          {entry.duration}
                        </Text>
                      </Box>

                      {/* Volume reference */}
                      <Box bg="gray.50" p={3} borderRadius="md">
                        <Text fontSize="xs" color="gray.500">
                          Volume / Formulation Reference
                        </Text>

                        <Text fontSize="sm" fontWeight="medium">
                          {entry.volumeMlCalculation}
                        </Text>
                      </Box>
                    </SimpleGrid>
                  </Box>

                  {/* Patient-specific calculations */}
                  <Box
                    bg="green.50"
                    border="1px solid"
                    borderColor="green.200"
                    borderRadius="lg"
                    p={4}
                  >
                    <Heading size="sm" color="green.800" mb={3}>
                      Patient-Specific Calculations
                    </Heading>

                    <Box
                      bg={isVerified ? "green.100" : "orange.50"}
                      borderRadius="md"
                      p={3}
                      mb={3}
                    >
                      <Text
                        fontSize="xs"
                        fontWeight="semibold"
                        color={isVerified ? "green.800" : "orange.800"}
                      >
                        {isVerified
                          ? "Verified Clinical Protocol"
                          : "Clinical Verification Pending"}
                      </Text>

                      {validation?.issues.map((issue) => (
                        <Text
                          key={issue}
                          fontSize="xs"
                          color="orange.700"
                          mt={1}
                        >
                          • {issue}
                        </Text>
                      ))}
                    </Box>

                    {calculatedTreatments.length > 0 ? (
                      <VStack align="stretch" gap={4}>
                        {calculatedTreatments.map(({ rule, result }) => (
                          <Box key={rule.id} bg="white" borderRadius="md" p={3}>
                            <Text
                              fontWeight="semibold"
                              color="green.800"
                              mb={3}
                            >
                              {rule.medication}
                            </Text>

                            {result ? (
                              <SimpleGrid columns={{ base: 1, sm: 2 }} gap={3}>
                                <Box>
                                  <Text fontSize="xs" color="gray.500">
                                    Dose per Administration
                                  </Text>

                                  <Heading size="md" color="green.800">
                                    {result.doseMg} mg
                                  </Heading>
                                </Box>

                                <Box>
                                  <Text fontSize="xs" color="gray.500">
                                    Total Daily Dose
                                  </Text>

                                  <Heading size="md" color="green.800">
                                    {result.dailyDoseMg} mg
                                  </Heading>
                                </Box>

                                <Box>
                                  <Text fontSize="xs" color="gray.500">
                                    Administration Volume
                                  </Text>

                                  <Heading size="md" color="green.800">
                                    {result.volumeMl !== null
                                      ? `${result.volumeMl} mL`
                                      : "--"}
                                  </Heading>
                                </Box>

                                <Box>
                                  <Text fontSize="xs" color="gray.500">
                                    Frequency
                                  </Text>

                                  <Heading size="md" color="green.800">
                                    {rule.dosesPerDay} times/day
                                  </Heading>
                                </Box>
                              </SimpleGrid>
                            ) : (
                              <Text fontSize="sm" color="orange.700">
                                Calculation unavailable. Check patient
                                eligibility and rule validation.
                              </Text>
                            )}
                          </Box>
                        ))}
                      </VStack>
                    ) : (
                      <VStack align="stretch" gap={3}>
                        <SimpleGrid columns={2} gap={3}>
                          <Box bg="white" p={3} borderRadius="md">
                            <Text fontSize="xs" color="gray.500">
                              Calculated Dose
                            </Text>

                            <Heading size="lg" color="green.800">
                              -- mg
                            </Heading>
                          </Box>

                          <Box bg="white" p={3} borderRadius="md">
                            <Text fontSize="xs" color="gray.500">
                              Calculated Volume
                            </Text>

                            <Heading size="lg" color="green.800">
                              -- mL
                            </Heading>
                          </Box>
                        </SimpleGrid>

                        <Text fontSize="xs" color="orange.700">
                          No validated calculation rule is available for this
                          disease.
                        </Text>
                      </VStack>
                    )}
                  </Box>

                  {/* Clinical notes */}
                  <Box bg="blue.50" borderRadius="md" p={3}>
                    <Text
                      fontSize="xs"
                      fontWeight="semibold"
                      color="blue.700"
                      mb={2}
                    >
                      CLINICAL NOTES — UNVERIFIED REFERENCE
                    </Text>

                    <Text fontSize="sm" color="blue.900">
                      {entry.notes}
                    </Text>
                  </Box>
                </VStack>
              )}
            </Box>
          );
        })}

        {/* No matching results */}
        {filteredDiseases.length === 0 && (
          <Box textAlign="center" py={6}>
            <Text fontSize="sm" color="gray.500">
              No matching diseases found.
            </Text>

            <Button
              size="xs"
              variant="outline"
              colorPalette="green"
              mt={3}
              onClick={() => {
                setSearchQuery("");
                setSelectedCategory("all");
              }}
            >
              Clear filters
            </Button>
          </Box>
        )}
      </VStack>
    </Box>
  );
};

export default DiseaseManagement;
