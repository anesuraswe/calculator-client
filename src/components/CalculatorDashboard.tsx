import { Box, Heading, SimpleGrid, Text, VStack } from "@chakra-ui/react";
import { searchCalculators } from "../utils/calculatorSearch";
import { calculators } from "../data/calculators";
import CalculatorCard from "./CalculatorCard";
import { SearchX } from "lucide-react";

interface CalculatorDashboardProps {
  onSelectCalculator: (id: string) => void;
  searchQuery: string;
}

const CalculatorDashboard = ({
  onSelectCalculator,
  searchQuery,
}: CalculatorDashboardProps) => {
  const query = searchQuery.trim().toLowerCase();

  const filteredCalculators = searchCalculators(calculators, searchQuery);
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
        {searchQuery.trim() !== "" && (
          <Text fontSize="sm" color="#64748B">
            {filteredCalculators.length} of {calculators.length} calculators
            found
          </Text>
        )}
        {filteredCalculators.length > 0 ? (
          <SimpleGrid columns={{ base: 1, sm: 2 }} gap={4}>
            {filteredCalculators.map((calculator) => (
              <CalculatorCard
                key={calculator.id}
                calculator={calculator}
                onSelect={onSelectCalculator}
              />
            ))}
          </SimpleGrid>
        ) : (
          <VStack
            py={12}
            px={4}
            gap={3}
            textAlign="center"
            border="1px dashed"
            borderColor="gray.300"
            borderRadius="xl"
          >
            <SearchX size={36} color="#94A3B8" />

            <Heading size="sm" color="#123B4A">
              No calculators found
            </Heading>

            <Text fontSize="sm" color="#64748B">
              No results matching "{searchQuery}". Try another medication,
              disease or clinical term.
            </Text>
          </VStack>
        )}
      </VStack>
    </Box>
  );
};

export default CalculatorDashboard;
