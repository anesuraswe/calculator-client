
import { useState } from "react";
import {
  Box,
  Button,
  Heading,
  HStack,
  SimpleGrid,
  Text,
  VStack,
} from "@chakra-ui/react";

import { Stethoscope } from "lucide-react";

import {
  ART_WEIGHT_BANDS_EDLIZ,
  TB_PREVENTION_BANDS_EDLIZ,
} from "../data/edlizData";

interface ClinicalAssessmentProps {
  weight: number | null;
  ageMonths: number | null;
}

type AssessmentType = "art" | "tb";

const ClinicalAssessment = ({
  weight,
  ageMonths,
}: ClinicalAssessmentProps) => {
  const [selectedAssessment, setSelectedAssessment] =
    useState<AssessmentType>("art");

  const validWeight =
    weight !== null &&
    Number.isFinite(weight) &&
    weight > 0;

  const developmentMode = import.meta.env.DEV;

  // Find the corresponding ART weight band
  const artBand =
    validWeight && weight !== null
      ? ART_WEIGHT_BANDS_EDLIZ.find(
          (band) =>
            weight >= band.weightMinKg &&
            weight <= band.weightMaxKg,
        )
      : undefined;

  // Find the corresponding TB weight band
  const tbBand =
    validWeight && weight !== null
      ? TB_PREVENTION_BANDS_EDLIZ.find(
          (band) =>
            weight >= band.minKg &&
            weight <= band.maxKg,
        )
      : undefined;

  const artMedications = artBand
    ? [
        {
          name: "Abacavir / Lamivudine",
          formulation: "60 / 30 mg dispersible tablets",
          quantity: artBand.abc3tc60_30_tabs,
          unit: "tablet(s)",
        },
        {
          name: "Dolutegravir",
          formulation: "10 mg dispersible tablets",
          quantity: artBand.dtg10_tabs,
          unit: "tablet(s)",
        },
        {
          name: "Lopinavir / Ritonavir",
          formulation: "40 / 10 mg pellets",
          quantity: artBand.lpvr_pellets_sachets,
          unit: "sachet(s)",
        },
      ]
    : [];

  const tbMedications = tbBand
    ? [
        {
          name: "Isoniazid",
          formulation: "100 mg tablets",
          quantity: tbBand.inh100mgTabs,
          unit: "tablet(s)",
        },
        {
          name: "Rifampicin / Isoniazid",
          formulation: "75 / 50 mg tablets",
          quantity: tbBand.rh75_50mgTabs,
          unit: "tablet(s)",
        },
      ]
    : [];

  const selectedMedications =
    selectedAssessment === "art"
      ? artMedications
      : tbMedications;

  const selectedWeightBand =
    selectedAssessment === "art"
      ? artBand
        ? `${artBand.weightMinKg} - ${artBand.weightMaxKg} kg`
        : null
      : tbBand
        ? `${tbBand.minKg} - ${tbBand.maxKg} kg`
        : null;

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
              Clinical Assessment
            </Heading>
          </HStack>

          <Text fontSize="sm" color="gray.500" mt={1}>
            Paediatric clinical treatment references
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

        {/* Assessment selector */}
        <SimpleGrid columns={2} gap={2}>
          <Button
            size="sm"
            colorPalette="green"
            variant={
              selectedAssessment === "art"
                ? "solid"
                : "outline"
            }
            onClick={() => setSelectedAssessment("art")}
          >
            HIV / ART
          </Button>

          <Button
            size="sm"
            colorPalette="green"
            variant={
              selectedAssessment === "tb"
                ? "solid"
                : "outline"
            }
            onClick={() => setSelectedAssessment("tb")}
          >
            TB Prevention
          </Button>
        </SimpleGrid>

        {/* Assessment heading */}
        <Box>
          <Heading size="sm">
            {selectedAssessment === "art"
              ? "Antiretroviral Therapy"
              : "Tuberculosis Preventive Treatment"}
          </Heading>

          <Text fontSize="sm" color="gray.500" mt={1}>
            Weight-based medication reference
          </Text>
        </Box>

        {/* Missing patient details */}
        {!validWeight && (
          <Box bg="orange.50" p={3} borderRadius="md">
            <Text fontSize="sm" color="orange.700">
              Enter a valid patient weight to identify
              the corresponding weight band.
            </Text>
          </Box>
        )}

        {/* Weight band */}
        {validWeight && selectedWeightBand && (
          <Box bg="blue.50" p={3} borderRadius="md">
            <Text fontSize="xs" color="blue.700">
              Matched weight band
            </Text>

            <Heading size="lg" color="blue.800">
              {selectedWeightBand}
            </Heading>
          </Box>
        )}

        {/* Unsupported weight */}
        {validWeight && !selectedWeightBand && (
          <Box bg="orange.50" p={3} borderRadius="md">
            <Text fontSize="sm" color="orange.700">
              No matching weight band is available
              for this patient in the reference dataset.
            </Text>
          </Box>
        )}

        {/* Medication references */}
        {selectedMedications.map((medication) => (
          <Box
            key={medication.name}
            border="1px solid"
            borderColor="gray.200"
            borderRadius="lg"
            p={4}
          >
            <VStack align="stretch" gap={3}>
              <Box>
                <Heading size="sm" color="green.700">
                  {medication.name}
                </Heading>

                <Text fontSize="xs" color="gray.500" mt={1}>
                  {medication.formulation}
                </Text>
              </Box>

              <Box bg="green.50" p={3} borderRadius="md">
                <Text fontSize="xs" color="green.700">
                  Dataset reference quantity
                </Text>

                <Heading size="lg" color="green.800">
                  {developmentMode &&
                  medication.quantity !== undefined
                    ? `${medication.quantity} ${medication.unit}`
                    : "--"}
                </Heading>
              </Box>

              {medication.quantity === undefined && (
                <Text fontSize="xs" color="gray.500">
                  No quantity specified for this weight band.
                </Text>
              )}
            </VStack>
          </Box>
        ))}

        {/* Clinical warning */}
        <Box bg="orange.50" p={3} borderRadius="md">
          <Text fontSize="xs" color="orange.800">
            {developmentMode
              ? "Development only: unverified reference data."
              : "Medication quantities require clinical validation."}
            {" "}Weight alone does not establish treatment
            eligibility, regimen selection, frequency or duration.
            Listed medications are not necessarily intended
            to be administered together.
          </Text>
        </Box>
      </VStack>
    </Box>
  );
};

export default ClinicalAssessment;
