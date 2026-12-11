
import {
  Box,
  Flex,
  Text,
} from "@chakra-ui/react";

import { ChevronRight } from "lucide-react";
import type { Calculator } from "../data/calculators";

interface CalculatorCardProps {
  calculator: Calculator;
  onSelect: (id: string) => void;
}

const calculatorColors: Record<
  string,
  {
    bg: string;
    color: string;
    border: string;
    hover: string;
  }
> = {
  observations: {
    bg: "#ECFDF5",
    color: "#047857",
    border: "#A7F3D0",
    hover: "#D1FAE5",
  },

  fluids: {
    bg: "#F0F9FF",
    color: "#0369A1",
    border: "#BAE6FD",
    hover: "#E0F2FE",
  },

  equipment: {
    bg: "#F5F3FF",
    color: "#6D28D9",
    border: "#DDD6FE",
    hover: "#EDE9FE",
  },

  resuscitation: {
    bg: "#FEF2F2",
    color: "#B91C1C",
    border: "#FECACA",
    hover: "#FEE2E2",
  },

  medications: {
    bg: "#FFFBEB",
    color: "#B45309",
    border: "#FDE68A",
    hover: "#FEF3C7",
  },

  assessment: {
    bg: "#F0FDFA",
    color: "#0F766E",
    border: "#99F6E4",
    hover: "#CCFBF1",
  },

  diseases: {
    bg: "#EEF2FF",
    color: "#4338CA",
    border: "#C7D2FE",
    hover: "#E0E7FF",
  },
};

const CalculatorCard = ({
  calculator,
  onSelect,
}: CalculatorCardProps) => {
  const Icon = calculator.icon;

  const colors =
    calculatorColors[calculator.id] ??
    calculatorColors.observations;

  return (
    <Flex
      as="button"
      
      w="100%"
      align="center"
      gap={3}
      p={3}
      bg={colors.bg}
      border="1px solid"
      borderColor={colors.border}
      borderRadius="lg"
      cursor="pointer"
      textAlign="left"
      transition="all 0.2s ease"
      onClick={() => onSelect(calculator.id)}
      _hover={{
        bg: colors.hover,
        borderColor: colors.color,
        shadow: "sm",
      }}
      _active={{
        transform: "scale(0.99)",
      }}
      _focusVisible={{
        outline: "2px solid",
        outlineColor: colors.color,
        outlineOffset: "2px",
      }}
    >
      {/* Calculator icon */}
      <Flex
        w="38px"
        h="38px"
        flexShrink={0}
        align="center"
        justify="center"
        bg="white"
        color={colors.color}
        borderRadius="md"
      >
        <Icon size={20} strokeWidth={1.8} />
      </Flex>

      {/* Calculator information */}
      <Box flex={1} minW={0}>
        <Text
          fontSize="sm"
          fontWeight="semibold"
          color={colors.color}
          lineHeight="short"
        >
          {calculator.title}
        </Text>

        <Text
          fontSize="xs"
          color="#64748B"
          lineClamp={1}
          mt={1}
        >
          {calculator.description}
        </Text>
      </Box>

      {/* Navigation indicator */}
      <Box
        color={colors.color}
        flexShrink={0}
      >
        <ChevronRight size={18} />
      </Box>
    </Flex>
  );
};

export default CalculatorCard;
