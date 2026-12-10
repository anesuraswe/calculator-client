
import { useState } from "react";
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

import {
  Stethoscope,
  Search,
  ChevronDown,
  ChevronUp,
} from "lucide-react";

import { EDLIZ_DISEASE_DATASET } from "../data/edlizDiseaseData";

interface DiseaseManagementProps {
  weight: number | null;
  ageMonths: number | null;
  height?: number | null;
}

const DiseaseManagement = ({
  weight,
  ageMonths,
  height,
}: DiseaseManagementProps) => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] =
    useState("all");

  const [expandedDisease, setExpandedDisease] =
    useState<string | null>(null);

  // Extract unique disease categories
  const categories = [
    ...new Set(
      EDLIZ_DISEASE_DATASET.map(
        (entry) => entry.category,
      ),
    ),
  ];

  // Filter diseases
  const filteredDiseases = EDLIZ_DISEASE_DATASET.filter(
    (entry) => {
      const query = searchQuery.trim().toLowerCase();

      const matchesSearch = [
        entry.disease,
        entry.category,
        entry.clinicalSigns,
        entry.firstLineTreatment,
      ].some((value) =>
        value.toLowerCase().includes(query),
      );

      const matchesCategory =
        selectedCategory === "all" ||
        entry.category === selectedCategory;

      return matchesSearch && matchesCategory;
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

            <Heading size="md">
              Disease Management
            </Heading>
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
                {ageMonths !== null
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
        <InputGroup
          startElement={<Search size={18} />}
        >
          <Input
            placeholder="Search disease or clinical signs..."
            value={searchQuery}
            onChange={(e) =>
              setSearchQuery(e.target.value)
            }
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
              variant={
                selectedCategory === "all"
                  ? "solid"
                  : "outline"
              }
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
                variant={
                  selectedCategory === category
                    ? "solid"
                    : "outline"
                }
                onClick={() =>
                  setSelectedCategory(category)
                }
              >
                {category}
              </Button>
            ))}
          </HStack>
        </Box>

        {/* Results count */}
        <Text fontSize="xs" color="gray.500">
          Showing {filteredDiseases.length} of{" "}
          {EDLIZ_DISEASE_DATASET.length} disease protocols
        </Text>

        {/* Disease cards */}
        {filteredDiseases.map((entry) => {
          const isExpanded =
            expandedDisease === entry.disease;

          return (
            <Box
              key={entry.disease}
              border="1px solid"
              borderColor={
                isExpanded ? "green.300" : "gray.200"
              }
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
                  setExpandedDisease(
                    isExpanded ? null : entry.disease,
                  )
                }
              >
                <Box flex={1}>
                  <Text
                    fontSize="xs"
                    color="gray.500"
                    fontWeight="normal"
                  >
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

                    <Text fontSize="sm">
                      {entry.clinicalSigns}
                    </Text>
                  </Box>

                  {/* Treatment reference */}
                  <Box bg="green.50" p={3} borderRadius="md">
                    <Text
                      fontSize="xs"
                      color="green.700"
                      mb={1}
                    >
                      DATASET TREATMENT REFERENCE
                    </Text>

                    <Text
                      fontSize="sm"
                      fontWeight="semibold"
                      color="green.800"
                    >
                      {entry.firstLineTreatment}
                    </Text>

                    <Text fontSize="xs" color="green.700" mt={2}>
                      Unverified source entry — not a
                      patient-specific prescription.
                    </Text>
                  </Box>

                  {/* Weight-band availability */}
                  <Box bg="blue.50" p={3} borderRadius="md">
                    <Text fontSize="xs" color="blue.700">
                      Weight-based references
                    </Text>

                    <Text fontSize="sm" color="blue.800">
                      {entry.weightBands.length > 0
                        ? `${entry.weightBands.length} weight bands available`
                        : "No predefined weight bands"}
                    </Text>
                  </Box>

                  {/* Calculation status */}
                  <Box
                    bg="orange.50"
                    p={3}
                    borderRadius="md"
                  >
                    <Text fontSize="xs" color="orange.800">
                      Patient-specific dosage and volume
                      calculations require verified
                      clinical rules.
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
