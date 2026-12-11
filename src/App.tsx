import { useState } from "react";
import { Box, Container, Grid, Heading, Text, VStack } from "@chakra-ui/react";

import NavBar from "./components/NavBar";
import PatientForm from "./components/PatientForm";

import CalculatorDashboard from "./components/CalculatorDashboard";
import Observations from "./components/Observations";
import FluidCalculations from "./components/FluidCalculations";
import Resuscitation from "./components/Resuscitation";
import Medications from "./components/Medications";
import ClinicalAssessment from "./components/ClinicalAssesment";
import DiseaseManagement from "./components/DiseaseManagement";

import type { PatientDetails } from "./types/patient";
import { calculators } from "./data/calculators";

const getAgeInMonths = (dateOfBirth: string): number => {
  const [year, month, day] = dateOfBirth.split("-").map(Number);

  const dob = new Date(year, month - 1, day);
  const today = new Date();

  let ageMonths =
    (today.getFullYear() - dob.getFullYear()) * 12 +
    (today.getMonth() - dob.getMonth());

  if (today.getDate() < dob.getDate()) {
    ageMonths--;
  }

  return ageMonths;
};

function App() {
  const [searchQuery, setSearchQuery] = useState("");
  const [patient, setPatient] = useState<PatientDetails | null>(null);
  const [selectedCalculator, setSelectedCalculator] = useState<string | null>(
    "diseases",
  );

  const patientAgeMonths = patient ? getAgeInMonths(patient.dateOfBirth) : null;

  const selected = calculators.find(
    (calculator) => calculator.id === selectedCalculator,
  );

  return (
    <Box minH="100vh" bg="#F7F9FB" color="fg">
      <NavBar onSearch={setSearchQuery} />

      <Container maxW="1400px" py={{ base: 6, md: 10 }}>
        <VStack align="stretch" gap={6}>
          <PatientForm onChange={setPatient} onSubmit={() => {}} />
          {patient && (
            <Text color="fg.muted" fontSize="sm">
              Patient details saved.
            </Text>
          )}

          {/* Dashboard and calculator panel */}
          <Grid
            templateColumns={{ base: "1fr", md: "1fr 2fr" }}
            gap={6}
            alignItems="start"
          >
            <Box minW="0">
              <CalculatorDashboard
                onSelectCalculator={setSelectedCalculator}
                searchQuery={searchQuery}
              />
            </Box>

            {/* Right: Selected calculator */}
            <Box
              minW="0"
              position={{ base: "static", md: "sticky" }}
              top={{ md: "90px" }}
              borderWidth="1px"
              borderColor="border"
              borderRadius="xl"
              bg="bg"
              p={{ base: 4, md: 5 }}
              minH="300px"
              maxH={{ base: "none", md: "calc(100vh - 120px)" }}
              overflowY={{ base: "visible", md: "auto" }}
              overflowX="hidden"
              
            >
              {selected ? (
                selectedCalculator === "observations" ? (
                  <Observations ageMonths={patientAgeMonths} />
                ) : selectedCalculator === "fluids" ? (
                  <FluidCalculations weight={patient?.weight ?? null} />
                ) : selectedCalculator === "resuscitation" ? (
                  <Resuscitation weight={patient?.weight ?? null} />
                ) : selectedCalculator === "medications" ? (
                  <Medications
                    weight={patient?.weight ?? null}
                    ageMonths={patientAgeMonths}
                  />
                ) : selectedCalculator === "assessment" ? (
                  <ClinicalAssessment
                    weight={patient?.weight ?? null}
                    ageMonths={patientAgeMonths}
                  />
                ) : selectedCalculator === "diseases" ? (
                  <DiseaseManagement
                    weight={patient?.weight ?? null}
                    ageMonths={patientAgeMonths}
                    height={patient?.height ?? null}
                    dateOfBirth={patient?.dateOfBirth ?? null}
                    globalSearchQuery={searchQuery}
                  />
                ) : (
                  <VStack>
                    <Heading size="md">{selected.title}</Heading>

                    <Text color="gray.500">
                      This calculator module is under development.
                    </Text>
                  </VStack>
                )
              ) : (
                <VStack
                  justify="center"
                  align="center"
                  textAlign="center"
                  minH="260px"
                  gap={3}
                >
                  <Heading size="md" color="#123B4A">
                    Select a calculator
                  </Heading>
                  <Text color="	#64748B" fontSize="sm" maxW="250px">
                    Choose a calculator from the dashboard to view it here.
                  </Text>
                </VStack>
              )}
            </Box>
          </Grid>
        </VStack>
      </Container>
    </Box>
  );
}

export default App;
