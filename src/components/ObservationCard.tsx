
import {
  Box,
  Flex,
  Text,
} from "@chakra-ui/react";

import type {
  ObservationConfig,
} from "../data/observationConfig";

interface ObservationCardProps {
  observation: ObservationConfig;
  value: string;
}

const ObservationCard = ({
  observation,
  value,
}: ObservationCardProps) => {
  const {
    title,
    abbreviation,
    icon: Icon,
    unit,
    colors,
  } = observation;

  return (
    <Flex
      align="center"
      gap={3}
      p={3}
      bg={colors.bg}
      borderWidth="1px"
      borderColor={colors.border}
      borderRadius="lg"
      w="100%"
    >
      {/* Icon */}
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

      {/* Observation details */}
      <Box flex={1} minW={0}>
        <Text
          fontSize="sm"
          fontWeight="semibold"
          color={colors.color}
          lineHeight="short"
        >
          {title}
        </Text>

        <Text
          fontSize="xs"
          color="#64748B"
          mt={1}
        >
          {abbreviation}
        </Text>
      </Box>

      {/* Observation value */}
      <Box
        textAlign="right"
        flexShrink={0}
      >
        <Text
          fontSize="lg"
          fontWeight="bold"
          color={colors.color}
          lineHeight="short"
          fontVariantNumeric="tabular-nums"
        >
          {value}
        </Text>

        <Text
          fontSize="2xs"
          color="#64748B"
          mt={1}
        >
          {unit}
        </Text>
      </Box>
    </Flex>
  );
};

export default ObservationCard;
