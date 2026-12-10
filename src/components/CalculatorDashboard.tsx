import { Box, Heading, SimpleGrid, Text, VStack } from "@chakra-ui/react";
import {
  VITAL_SIGNS_EDLIZ,
  FLUID_PLANS_EDLIZ,
  DRUGS_EDLIZ,
} from "../data/edlizData";
import { EDLIZ_DISEASE_DATASET } from "../data/edlizDiseaseData";
import { calculators } from "../data/calculators";
import CalculatorCard from "./CalculatorCard";

interface CalculatorDashboardProps {
  onSelectCalculator: (id: string) => void;
  searchQuery: string;
}

const CalculatorDashboard = ({
  onSelectCalculator,
  searchQuery,
}: CalculatorDashboardProps) => {
  const query = searchQuery.trim().toLowerCase();

  const filteredCalculators = calculators.filter((calculator) => {
    if (calculator.id === "diseases") {
      const query = searchQuery.trim().toLowerCase();

      return [
        calculator.title,
        calculator.description,
        calculator.category,
        ...EDLIZ_DISEASE_DATASET.flatMap((entry) => [
          entry.disease,
          entry.category,
          entry.clinicalSigns,
          entry.firstLineTreatment,
        ]),
      ].some((value) => value.toLowerCase().includes(query));
    }
    const relatedData = [
      ...VITAL_SIGNS_EDLIZ.map(
        (item) => `${item.ageLabel} vital signs observations`,
      ),

      ...FLUID_PLANS_EDLIZ.map(
        (item) => `${item.title} ${item.indication} ${item.fluidType}`,
      ),

      ...DRUGS_EDLIZ.map(
        (item) =>
          `${item.name} ${item.indication} ${item.formulation} ${item.tags.join(" ")}`,
      ),
    ];

    const calculatorData = relatedData.join(" ");

    const searchableText =
      `${calculator.title} ${calculator.description} ${calculator.category} ${calculator.id} ${calculatorData}`.toLowerCase();

    return searchableText.includes(query);
  });
  return (
    <Box id="calculators" w="100%">
      <VStack align="stretch" gap={6}>
        <Box>
          <Text
            color="#123B4A"
            fontSize="xs"
            fontWeight="bold"
            letterSpacing="widest"
          >
            CALCULATOR LIBRARY
          </Text>

          <Heading fontSize={{ base: "md", md: "md" }} mt={2} color="#123B4A">
            Explore Calculators
          </Heading>

          <Text color="fg.muted" fontSize="xs">
            Select a category to access its tools.
          </Text>
        </Box>

        <SimpleGrid columns={{ base: 1, sm: 2 }} gap={4}>
          {filteredCalculators.map((calculator) => (
            <CalculatorCard
              key={calculator.id}
              calculator={calculator}
              onSelect={onSelectCalculator}
            />
          ))}
          {filteredCalculators.length === 0 && (
            <Text color="fg.muted" fontSize="sm" textAlign="center">
              No calculators found. Try another name or indication.
            </Text>
          )}
        </SimpleGrid>
      </VStack>
    </Box>
  );
};

export default CalculatorDashboard;
