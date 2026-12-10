
import { useState } from "react";
import {
  Box,
  Button,
  Heading,
  SimpleGrid,
  Text,
  VStack,
} from "@chakra-ui/react";

import { FLUID_PLANS_EDLIZ } from "../data/edlizData";

interface FluidCalculationsProps {
  weight: number | null;
}

const FluidCalculations = ({ weight }: FluidCalculationsProps) => {
  const [selectedPlanId, setSelectedPlanId] = useState("plan_a");

  const selectedPlan = FLUID_PLANS_EDLIZ.find(
    (plan) => plan.id === selectedPlanId,
  );

  if (!selectedPlan) return null;

  const totalVolume =
    weight && weight > 0
      ? weight * (selectedPlanId === "plan_a" ? 100 : selectedPlanId === "plan_b" ? 75 : 100)
      : null;

  const firstStageVolume =
    weight && weight > 0 ? weight * 30 : null;

  const secondStageVolume =
    weight && weight > 0 ? weight * 70 : null;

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
        <Box>
          <Heading size="md">Fluid Calculations</Heading>
          <Text color="gray.500" fontSize="sm" mt={1}>
            Paediatric fluid management reference
          </Text>
        </Box>

        {!weight ? (
          <Box bg="orange.50" p={3} borderRadius="md">
            <Text color="orange.700" fontSize="sm">
              Enter a valid patient weight in the Patient Form to calculate
              fluid volumes.
            </Text>
          </Box>
        ) : (
          <Box bg="blue.50" p={3} borderRadius="md">
            <Text fontSize="sm" color="blue.700">
              Patient weight: <strong>{weight} kg</strong>
            </Text>
          </Box>
        )}

        <Box>
          <Text fontWeight="semibold" mb={2}>
            Select fluid plan
          </Text>

          <SimpleGrid columns={3} gap={2}>
            {FLUID_PLANS_EDLIZ.map((plan) => (
              <Button
                key={plan.id}
                size="sm"
                variant={selectedPlanId === plan.id ? "solid" : "outline"}
                colorPalette={selectedPlanId === plan.id ? "blue" : "gray"}
                onClick={() => setSelectedPlanId(plan.id)}
              >
                {plan.id.replace("_", " ").toUpperCase()}
              </Button>
            ))}
          </SimpleGrid>
        </Box>

        <Box>
          <Heading size="sm" mb={2}>
            {selectedPlan.title}
          </Heading>
          <Text color="gray.600" fontSize="sm">
            {selectedPlan.indication}
          </Text>
        </Box>

        <Box bg="gray.50" p={4} borderRadius="lg">
          <Text fontSize="sm" color="gray.500">
            Calculated fluid volume
          </Text>

          <Heading size="2xl" color="blue.600" mt={1}>
            {totalVolume !== null
              ? `${totalVolume.toLocaleString()} mL`
              : "--"}
          </Heading>

          <Text fontSize="sm" color="gray.600" mt={1}>
            {selectedPlan.formulaMlKg}
          </Text>

          <Text fontSize="sm" color="gray.600">
            Duration: {selectedPlan.duration}
          </Text>
        </Box>

        {selectedPlanId === "plan_c" && weight && (
          <Box border="1px solid" borderColor="gray.200" p={3} borderRadius="md">
            <Text fontWeight="semibold" mb={2}>
              Fluid volume breakdown
            </Text>
            <Text fontSize="sm">
              First stage (30 mL/kg):{" "}
              <strong>{firstStageVolume} mL</strong>
            </Text>
            <Text fontSize="sm">
              Second stage (70 mL/kg):{" "}
              <strong>{secondStageVolume} mL</strong>
            </Text>
          </Box>
        )}

        <Box>
          <Text fontWeight="semibold" fontSize="sm" mb={1}>
            Recommended fluid
          </Text>
          <Text fontSize="sm" color="gray.600">
            {selectedPlan.fluidType}
          </Text>
        </Box>

        <Box>
          <Text fontWeight="semibold" fontSize="sm" mb={2}>
            Instructions
          </Text>

          <VStack align="stretch" gap={2}>
            {selectedPlan.instructions.map((instruction, index) => (
              <Text key={index} fontSize="sm" color="gray.600">
                {index + 1}. {instruction}
              </Text>
            ))}
          </VStack>
        </Box>

        <Text fontSize="xs" color="red.600">
          Clinical reference only. Confirm the appropriate plan, fluid,
          volume and administration rate against the current EDLIZ
          guidelines and local paediatric protocols. Plan C requires
          urgent clinical supervision.
        </Text>
      </VStack>
    </Box>
  );
};

export default FluidCalculations;
