import React, { useState, useEffect, useRef, useCallback, useMemo } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { Separator } from "@/components/ui/separator";
import { AlertCircle, CheckCircle2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import ValuationResult from "./ValuationResult";
import NumberPlateInput from "./NumberPlateInput";
import {
  DEFAULT_PLATE_META,
  formatPlate,
  PLATE_INVALID_MESSAGE,
  validatePlate,
  type PlateMeta,
} from "@/lib/plate";
import SearchableSelect from "./SearchableSelect";
import LeadGenerationModal from "./LeadGenerationModal";
import { supabase, SESSION_ID } from "@/integrations/supabase/client";
import { 
  carMakes, 
  getModelsByMake, 
  states, 
  getCitiesByState, 
  getTrimsByModel,
  getVariantsByTrim,
  getFuelTypesByTrim,
  getTransmissionsByTrimAndFuel,
  inferFuelAndTransmission,
  fuelTypes,
  transmissionTypes,
  bodyTypes,
  type CarModel,
  type CarTrim,
  type CarVariant,
  type City,
} from "@/utils/carData";
import { calculateValuation, type VehicleCondition, type ValuationResultData } from "@/utils/valuationCalculator";

const currentYear = new Date().getFullYear();
const years = Array.from({ length: 25 }, (_, i) => currentYear - i);

const formatIndianNumber = (num: number): string => {
  if (!num || num === 0) return '';
  const numStr = num.toString();
  let lastThree = numStr.substring(numStr.length - 3);
  const otherNumbers = numStr.substring(0, numStr.length - 3);
  if (otherNumbers !== '') {
    lastThree = ',' + lastThree;
  }
  return otherNumbers.replace(/\B(?=(\d{2})+(?!\d))/g, ",") + lastThree;
};

const parseIndianNumber = (str: string): number => {
  return parseInt(str.replace(/,/g, ''), 10) || 0;
};

const formatInWords = (num: number): string => {
  if (!num || num === 0) return '';
  if (num >= 10000000) {
    const crores = num / 10000000;
    return `₹ ${crores % 1 === 0 ? crores : crores.toFixed(2)} Crore`;
  } else if (num >= 100000) {
    const lakhs = num / 100000;
    return `₹ ${lakhs % 1 === 0 ? lakhs : lakhs.toFixed(2)} Lakh`;
  } else if (num >= 1000) {
    const thousands = num / 1000;
    return `₹ ${thousands % 1 === 0 ? thousands : thousands.toFixed(2)} Thousand`;
  }
  return `₹ ${num}`;
};

const insuranceTypes = [
  { id: "comprehensive", name: "Comprehensive Insurance" },
  { id: "third-party", name: "Third-Party Insurance" },
  { id: "zero-dep", name: "Zero Depreciation Insurance" },
  { id: "none", name: "No Insurance" }
];

const CarValuationForm = () => {
  const { toast } = useToast();
  const [step, setStep] = useState<number>(1);
  const [isEditing, setIsEditing] = useState(false);
  const [autoSaveMessage, setAutoSaveMessage] = useState<string | null>(null);
  
  const [selectedMake, setSelectedMake] = useState<string>("");
  const [selectedModel, setSelectedModel] = useState<string>("");
  const [selectedTrim, setSelectedTrim] = useState<string>("");
  const [selectedVariant, setSelectedVariant] = useState<string>("");
  const [year, setYear] = useState<number | null>(null);
  const [fuelType, setFuelType] = useState<string>("");
  const [transmission, setTransmission] = useState<string>("");
  const [bodyType, setBodyType] = useState<string>("");
  
  const [kilometers, setKilometers] = useState<string>("");
  const [kilometersDisplay, setKilometersDisplay] = useState<string>("");
  const [ownerNumber, setOwnerNumber] = useState<number>(1);
  const [condition, setCondition] = useState<VehicleCondition>("good");
  const [usageType, setUsageType] = useState<string>("daily");
  const [purchasePrice, setPurchasePrice] = useState<string>("");
  const [purchasePriceDisplay, setPurchasePriceDisplay] = useState<string>("");
  
  const [accidentHistory, setAccidentHistory] = useState<boolean>(false);
  const [serviceRecords, setServiceRecords] = useState<boolean>(false);
  const [mechanicalIssues, setMechanicalIssues] = useState<boolean>(false);
  const [paintWork, setPaintWork] = useState<boolean>(false);
  const [dents, setDents] = useState<boolean>(false);
  const [additionalNotes, setAdditionalNotes] = useState<string>("");
  
  const [registrationState, setRegistrationState] = useState<string>("");
  const [registrationCity, setRegistrationCity] = useState<string>("");
  const [registrationNumber, setRegistrationNumber] = useState<string>("");
  const [plateMeta, setPlateMeta] = useState<PlateMeta>(DEFAULT_PLATE_META);
  const [challanPending, setChallanPending] = useState<boolean>(false);
  const [insuranceType, setInsuranceType] = useState<string>("");
  
  const [modelOptions, setModelOptions] = useState<CarModel[]>([]);
  const [trimOptions, setTrimOptions] = useState<CarTrim[]>([]);
  const [variantOptions, setVariantOptions] = useState<CarVariant[]>([]);
  const [cityOptions, setCityOptions] = useState<City[]>([]);
  
  const [errors, setErrors] = useState<Record<string, string>>({});
  
  const [valuationResult, setValuationResult] = useState<ValuationResultData | null>(null);
  const [valuationId, setValuationId] = useState<string | null>(null);
  
  const [showLeadModal, setShowLeadModal] = useState(false);
  const leadModalTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const autoSaveTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const autoSaveInFlightRef = useRef<Promise<void> | null>(null);
  const valuationIdRef = useRef<string | null>(null);
  const submittingRef = useRef(false);
  const isEditingRef = useRef(false);
  useEffect(() => { valuationIdRef.current = valuationId; }, [valuationId]);
  useEffect(() => { isEditingRef.current = isEditing; }, [isEditing]);

  // Must match the x-session-id header on the supabase client (RLS enforced).
  const sessionIdRef = useRef<string>(SESSION_ID);
  
  // Auto-save message fade out
  useEffect(() => {
    if (autoSaveMessage) {
      const timer = setTimeout(() => setAutoSaveMessage(null), 3000);
      return () => clearTimeout(timer);
    }
  }, [autoSaveMessage]);

  // Build the current form data snapshot for auto-save
  const buildFormData = useCallback(() => ({
    car_make: selectedMake,
    car_model: selectedModel,
    car_trim: selectedTrim || null,
    car_variant: selectedVariant || null,
    manufacture_year: year || currentYear,
    fuel_type: fuelType || 'petrol',
    transmission: transmission || 'manual',
    body_type: bodyType || 'sedan',
    kilometers_driven: Number(kilometers) || 0,
    owner_number: ownerNumber,
    vehicle_condition: condition,
    usage_type: usageType || null,
    purchase_price: purchasePrice ? Number(purchasePrice) : null,
    accident_history: accidentHistory,
    service_records: serviceRecords,
    mechanical_issues: mechanicalIssues,
    paint_work: paintWork,
    dents: dents,
    additional_notes: additionalNotes || null,
    registration_state: registrationState || 'NA',
    registration_city: registrationCity || 'NA',
    registration_number: registrationNumber ? formatPlate(registrationNumber) : 'NA',
    challan_pending: challanPending,
    insurance_type: insuranceType || null,
    session_id: sessionIdRef.current,
  }), [selectedMake, selectedModel, selectedTrim, selectedVariant, year, fuelType, transmission, bodyType, kilometers, ownerNumber, condition, usageType, purchasePrice, accidentHistory, serviceRecords, mechanicalIssues, paintWork, dents, additionalNotes, registrationState, registrationCity, registrationNumber, challanPending, insuranceType]);

  // Auto-save: debounced effect that persists to Supabase once required DB fields exist
  useEffect(() => {
    const formattedPlate = registrationNumber ? formatPlate(registrationNumber) : "";
    if (!selectedMake || !selectedModel || formattedPlate.length < 4) return;

    if (autoSaveTimerRef.current) {
      clearTimeout(autoSaveTimerRef.current);
    }

    autoSaveTimerRef.current = setTimeout(() => {
      if (submittingRef.current) return;
      autoSaveInFlightRef.current = (async () => {
      const formData = buildFormData();

      try {
        if (valuationId) {
          // Update existing record via the server-side function (session_id
          // is verified there; direct table updates are not allowed by RLS).
          const { data: fnData, error } = await supabase.functions.invoke('valuation-update', {
            body: { id: valuationId, session_id: sessionIdRef.current, data: formData },
          });

          if (error) {
            console.error("Auto-save update error:", error);
          } else if (!fnData || fnData.updated === 0) {
            console.warn("Auto-save update matched 0 rows, re-inserting...");
            // Record may have been lost; re-insert
            const { error: reInsertError } = await supabase
              .from('car_valuations')
              .insert({ id: valuationId, ...formData });
            if (reInsertError) {
              console.error("Auto-save re-insert error:", reInsertError);
            } else {
              setAutoSaveMessage("Changes saved automatically");
            }
          } else {
            setAutoSaveMessage("Changes saved automatically");
          }
        } else {
          const newId = crypto.randomUUID();
          const { error } = await supabase
            .from('car_valuations')
            .insert({ id: newId, ...formData });

          if (error) {
            console.error("Auto-save insert error:", error);
          } else {
            valuationIdRef.current = newId;
            setValuationId(newId);
            setAutoSaveMessage("Draft saved automatically");
          }
        }
      } catch (err) {
        console.error("Auto-save error:", err);
      }
      })().finally(() => { autoSaveInFlightRef.current = null; });
    }, 1500); // 1.5s debounce

    return () => {
      if (autoSaveTimerRef.current) {
        clearTimeout(autoSaveTimerRef.current);
      }
    };
  }, [selectedMake, selectedModel, selectedTrim, selectedVariant, year, fuelType, transmission, bodyType, kilometers, ownerNumber, condition, usageType, purchasePrice, accidentHistory, serviceRecords, mechanicalIssues, paintWork, dents, additionalNotes, registrationState, registrationCity, registrationNumber, challanPending, insuranceType, valuationId, buildFormData]);

  useEffect(() => {
    if (valuationResult && !isEditing) {
      leadModalTimerRef.current = setTimeout(() => {
        setShowLeadModal(true);
      }, 10000);
    }
    return () => {
      if (leadModalTimerRef.current) {
        clearTimeout(leadModalTimerRef.current);
      }
    };
  }, [valuationResult, isEditing]);
  
  const handleLeadModalClose = () => {
    setShowLeadModal(false);
  };
  
  useEffect(() => {
    if (selectedMake) {
      const models = getModelsByMake(selectedMake);
      setModelOptions(models);
      if (!isEditingRef.current) {
        setSelectedModel("");
        setSelectedTrim("");
        setSelectedVariant("");
      }
    } else {
      setModelOptions([]);
    }
  }, [selectedMake]);
  
  useEffect(() => {
    if (selectedModel) {
      const trims = getTrimsByModel(selectedModel);
      setTrimOptions(trims);
      if (!isEditingRef.current) {
        setSelectedTrim("");
        setSelectedVariant("");
      }
    } else {
      setTrimOptions([]);
    }
  }, [selectedModel]);
  
  useEffect(() => {
    if (selectedTrim) {
      const variants = getVariantsByTrim(selectedTrim);
      setVariantOptions(variants);
      if (!isEditingRef.current) {
        setSelectedVariant("");
      }
    } else {
      setVariantOptions([]);
    }
  }, [selectedTrim]);

  // Fuel types valid for the selected variant/trim (falls back to all when nothing selected)
  const fuelTypeOptions = useMemo(() => {
    if (!selectedTrim) return fuelTypes;
    const list = getFuelTypesByTrim(selectedTrim);
    return list.length > 0 ? list : fuelTypes;
  }, [selectedTrim]);

  // Transmissions valid for the selected variant/trim + fuel type
  const transmissionOptions = useMemo(() => {
    if (!selectedTrim || !fuelType) return transmissionTypes;
    const list = getTransmissionsByTrimAndFuel(selectedTrim, fuelType);
    return list.length > 0 ? list : transmissionTypes;
  }, [selectedTrim, fuelType]);

  // Keep fuel / transmission consistent with the available options
  useEffect(() => {
    if (isEditingRef.current) return;
    setFuelType((prev) => {
      if (prev && !fuelTypeOptions.some((f) => f.id === prev)) {
        setTransmission("");
        return "";
      }
      return prev;
    });
  }, [fuelTypeOptions]);

  useEffect(() => {
    if (isEditingRef.current) return;
    setTransmission((prev) => {
      if (prev && !transmissionOptions.some((t) => t.id === prev)) {
        return "";
      }
      return prev;
    });
  }, [transmissionOptions]);

  useEffect(() => {
    if (registrationState) {
      setCityOptions(getCitiesByState(registrationState));
      if (!isEditingRef.current) {
        setRegistrationCity("");
      }
    } else {
      setCityOptions([]);
    }
  }, [registrationState]);
  
  const handlePurchasePriceChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const rawValue = e.target.value.replace(/,/g, '').replace(/[^0-9]/g, '');
    if (rawValue === '') {
      setPurchasePrice('');
      setPurchasePriceDisplay('');
      return;
    }
    const numValue = parseInt(rawValue, 10);
    setPurchasePrice(rawValue);
    setPurchasePriceDisplay(formatIndianNumber(numValue));
  };

  const handleKilometersChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const rawValue = e.target.value.replace(/,/g, '').replace(/[^0-9]/g, '');
    if (rawValue === '') {
      setKilometers('');
      setKilometersDisplay('');
      return;
    }
    const numValue = parseInt(rawValue, 10);
    setKilometers(rawValue);
    setKilometersDisplay(formatIndianNumber(numValue));
  };

  const formatKilometersInWords = (num: number): string => {
    if (!num || num === 0) return '';
    if (num >= 10000000) {
      const crores = num / 10000000;
      return `${crores % 1 === 0 ? crores : crores.toFixed(2)} Crore km`;
    } else if (num >= 100000) {
      const lakhs = num / 100000;
      return `${lakhs % 1 === 0 ? lakhs : lakhs.toFixed(2)} Lakh km`;
    } else if (num >= 1000) {
      const thousands = num / 1000;
      return `${thousands % 1 === 0 ? thousands : thousands.toFixed(1)}K km`;
    }
    return `${num} km`;
  };

  const handleRegistrationNumberChange = (raw: string, meta: PlateMeta) => {
    setRegistrationNumber(raw);
    setPlateMeta(meta);
  };

  
  const validateStep = (currentStep: number): boolean => {
    const newErrors: Record<string, string> = {};
    if (currentStep === 1) {
      if (!selectedMake) newErrors.make = "Please select a car make";
      if (!selectedModel) newErrors.model = "Please select a car model";
      if (!year) newErrors.year = "Please select year of manufacture";
      if (!fuelType) newErrors.fuelType = "Please select fuel type";
      if (!transmission) newErrors.transmission = "Please select transmission type";
      if (!bodyType) newErrors.bodyType = "Please select body type";
    } else if (currentStep === 2) {
      const kmNum = Number(kilometers);
      if (!kilometers) {
        newErrors.kilometers = "Please enter kilometers driven";
      } else if (!Number.isFinite(kmNum) || kmNum < 0 || kmNum > 9999999) {
        newErrors.kilometers = "Please enter kilometers between 0 and 99,99,999";
      }
      if (!ownerNumber) newErrors.ownerNumber = "Please select number of owners";
      if (!condition) newErrors.condition = "Please select vehicle condition";
      const priceNum = Number(purchasePrice);
      if (!purchasePrice) {
        newErrors.purchasePrice = "Please enter the purchase price";
      } else if (!Number.isFinite(priceNum) || priceNum < 50000 || priceNum > 1000000000) {
        newErrors.purchasePrice = "Please enter a valid purchase price (min ₹50,000)";
      }
    } else if (currentStep === 3) {
      if (!registrationState) newErrors.registrationState = "Please select registration state";
      if (!registrationCity) newErrors.registrationCity = "Please select registration city";
      if (!registrationNumber) {
        newErrors.registrationNumber = "Please enter registration number";
      } else if (!validatePlate(registrationNumber, plateMeta).valid) {
        newErrors.registrationNumber = PLATE_INVALID_MESSAGE;
      }
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };
  
  const nextStep = () => {
    if (validateStep(step)) {
      setStep(step + 1);
    }
  };
  
  const previousStep = () => {
    setStep(step - 1);
  };

  /**
   * Single, shared persistence routine used by BOTH the first "Get Valuation"
   * and every later "Update Valuation". It always writes the complete record
   * (all form fields + full spaced registration number + valuation result)
   * to the same row, so the first save is identical to an update.
   */
  const saveValuationToDatabase = async (result: ValuationResultData): Promise<string | null> => {
    const fullData = {
      ...buildFormData(),
      registration_state: registrationState,
      registration_city: registrationCity,
      registration_number: formatPlate(registrationNumber),
      estimated_value: result.estimatedValue,
      value_range_min: result.valueRange?.min ?? null,
      value_range_max: result.valueRange?.max ?? null,
      depreciation: result.depreciation,
      depreciation_percentage: result.depreciationPercentage,
      confidence_score: result.confidenceScore,
      market_demand: result.marketDemand,
    };

    const insertRow = async (id: string) => {
      const { error } = await supabase.from('car_valuations').insert({ id, ...fullData });
      if (error) console.error("Valuation insert error:", error);
      return !error;
    };

    try {
      const currentId = valuationIdRef.current;

      if (currentId) {
        const { data: fnData, error } = await supabase.functions.invoke('valuation-update', {
          body: { id: currentId, session_id: sessionIdRef.current, data: fullData },
        });

        if (!error && fnData && fnData.updated > 0) {
          setAutoSaveMessage("Valuation saved");
          return currentId;
        }

        console.warn("Full update did not apply, falling back to insert:", error || fnData);
        if (await insertRow(currentId)) return currentId;
      }

      const newId = crypto.randomUUID();
      if (await insertRow(newId)) {
        return newId;
      }

      toast({
        variant: "destructive",
        title: "Failed to save valuation",
        description: "Please try again."
      });
      return null;
    } catch (error: unknown) {
      const message = error instanceof Error ? error.message : "Could not save valuation. Please try again.";
      console.error("Error saving valuation to database:", error);
      toast({
        variant: "destructive",
        title: "Database error",
        description: message
      });
      return null;
    }
  };

  /** Cancel any pending draft save and wait for an in-flight one to finish. */
  const syncWithAutoSave = async () => {
    submittingRef.current = true;
    if (autoSaveTimerRef.current) clearTimeout(autoSaveTimerRef.current);
    if (autoSaveInFlightRef.current) await autoSaveInFlightRef.current;
  };

  const computeValuation = () => calculateValuation({
    make: selectedMake,
    model: selectedModel,
    trim: selectedTrim,
    variant: selectedVariant,
    year: year || currentYear,
    kilometers: Number(kilometers),
    ownerNumber,
    fuelType,
    transmission,
    bodyType,
    condition,
    accidentHistory,
    serviceRecords,
    hasMechanicalIssues: mechanicalIssues,
    hasPaintWork: paintWork,
    hasDents: dents,
    registrationState,
    registrationCity,
    challanPending,
    insuranceType,
    purchasePrice: purchasePrice ? Number(purchasePrice) : undefined
  });

  /** Calculate + save full record. Same path for first submit and updates. */
  const runValuationAndSave = async (): Promise<boolean> => {
    await syncWithAutoSave();
    try {
      const result = computeValuation();
      setValuationResult(result);
      const savedId = await saveValuationToDatabase(result);
      if (savedId) {
        valuationIdRef.current = savedId;
        setValuationId(savedId);
      }
      return true;
    } finally {
      submittingRef.current = false;
    }
  };

  const recalculateAndUpdate = async () => {
    try {
      await runValuationAndSave();
      toast({
        title: "Valuation updated!",
        description: "Your car's valuation has been recalculated with the updated details."
      });
    } catch (error) {
      console.error("Recalculation error:", error);
      toast({
        variant: "destructive",
        title: "Recalculation error",
        description: "There was an error recalculating. Please try again."
      });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateStep(step)) {
      toast({
        variant: "destructive",
        title: "Please fill all required fields",
        description: "Some required information is missing or incorrect."
      });
      return;
    }

    // If editing, recalculate and update existing record
    if (isEditing) {
      setIsEditing(false);
      await recalculateAndUpdate();
      return;
    }
    
    try {
      // Same full-record save path as "Update Valuation".
      await runValuationAndSave();
      toast({
        title: "Valuation completed!",
        description: "View your car's estimated value below."
      });
    } catch (error) {
      console.error("Valuation error:", error);
      toast({
        variant: "destructive",
        title: "Valuation error",
        description: "There was an error calculating your car's value. Please try again."
      });
    }
  };

  const handleEditSection = (targetStep: number) => {
    setIsEditing(true);
    setValuationResult(null); // Hide result, show form
    setStep(targetStep);
    
    // Scroll to form
    setTimeout(() => {
      const element = document.getElementById('valuation-form');
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }, 100);
  };

  // Handle "Update Valuation" from edit mode - submit on last step or explicit action
  const handleEditSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateStep(step)) {
      toast({
        variant: "destructive",
        title: "Please fill all required fields",
        description: "Some required information is missing or incorrect."
      });
      return;
    }

    setIsEditing(false);
    await recalculateAndUpdate();
  };
  
  const resetForm = () => {
    setSelectedMake("");
    setSelectedModel("");
    setSelectedTrim("");
    setSelectedVariant("");
    setYear(null);
    setFuelType("");
    setTransmission("");
    setBodyType("");
    setKilometers("");
    setKilometersDisplay("");
    setOwnerNumber(1);
    setCondition("good");
    setUsageType("daily");
    setPurchasePrice("");
    setPurchasePriceDisplay("");
    setAccidentHistory(false);
    setServiceRecords(false);
    setMechanicalIssues(false);
    setPaintWork(false);
    setDents(false);
    setAdditionalNotes("");
    setRegistrationState("");
    setRegistrationCity("");
    setRegistrationNumber("");
    setPlateMeta(DEFAULT_PLATE_META);
    setChallanPending(false);
    setInsuranceType("");
    
    setValuationResult(null);
    setValuationId(null);
    setStep(1);
    setIsEditing(false);
    setShowLeadModal(false);
    if (leadModalTimerRef.current) {
      clearTimeout(leadModalTimerRef.current);
    }
    // Keep the same session id so the new draft remains writable under RLS.
    sessionIdRef.current = SESSION_ID;
  };

  if (valuationResult && !isEditing) {
    return (
      <>
        <ValuationResult
          make={carMakes.find(make => make.id === selectedMake)?.name || selectedMake}
          model={modelOptions.find(model => model.id === selectedModel)?.name || selectedModel}
          year={year || currentYear}
          estimatedValue={valuationResult.estimatedValue}
          valueRange={valuationResult.valueRange}
          originalValue={valuationResult.originalValue}
          depreciation={valuationResult.depreciation}
          depreciationPercentage={valuationResult.depreciationPercentage}
          confidenceScore={valuationResult.confidenceScore}
          marketDemand={valuationResult.marketDemand}
          insuranceType={insuranceType ? insuranceTypes.find(type => type.id === insuranceType)?.name : undefined}
          valuationBreakdown={valuationResult.valuationBreakdown}
          multiplierBreakdown={valuationResult.multiplierBreakdown}
          comparables={valuationResult.comparables}
          resetForm={resetForm}
          onEditSection={handleEditSection}
          validUntil={valuationResult.validUntil}
          cityFactorDescription={valuationResult.cityFactorDescription}
          purchasePrice={purchasePrice ? Number(purchasePrice) : undefined}
        />
        <LeadGenerationModal 
          isOpen={showLeadModal} 
          onClose={handleLeadModalClose}
          valuationId={valuationId}
        />
      </>
    );
  }

  const formHandler = isEditing ? handleEditSubmit : handleSubmit;

  return (
    <form onSubmit={formHandler}>
      <Card className="bg-[#F8FAFC] border border-[#E2E8F0] rounded-2xl shadow-[0_24px_60px_-24px_rgba(11,18,32,0.14)] overflow-hidden">
        <CardHeader className="bg-[#0B1220] text-[#F8FAFC] border-b border-white/10 p-6 sm:px-10 sm:py-8">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-2">
            <span className="eyebrow-dark">
              <span className="w-2 h-2 rounded-full bg-[#FF9700]" />
              {isEditing ? "Edit Mode" : "Instant Valuation"}
            </span>
            <span className="text-xs font-mono uppercase tracking-widest text-[#94A3B8] tabular-nums">
              Step {step} / 03
            </span>
          </div>
          <CardTitle className="font-heading text-2xl sm:text-3xl font-bold tracking-tight text-white">
            {isEditing ? "Edit Car Details" : "Tell Us About Your Car"}
          </CardTitle>
          <CardDescription className="text-[#94A3B8] text-sm sm:text-base mt-1.5 max-w-xl">
            {isEditing
              ? "Update your car details below. Your valuation will be recalculated automatically."
              : "Three structured steps. Receive an estimated market value range and detailed report."}
          </CardDescription>
          {autoSaveMessage && (
            <div className="flex items-center gap-2 text-xs sm:text-sm mt-3 text-[#FF9700] font-medium">
              <CheckCircle2 className="h-4 w-4" />
              {autoSaveMessage}
            </div>
          )}
        </CardHeader>
        <CardContent className="p-6 sm:p-10 bg-[#F8FAFC]">
          {/* Progress Indicator */}
          <div className="mb-7">
            <div className="flex items-center justify-between text-xs sm:text-sm mb-2.5">
              <span className="font-heading font-semibold text-[#0B1220] tabular-nums">
                Step {step} of 3
              </span>
              <span className="font-medium text-[#0847F5] tabular-nums">
                {Math.round((step / 3) * 100)}% Complete
              </span>
            </div>
            <div className="valuation-progress-track w-full">
              <div
                className="valuation-progress-fill"
                style={{ width: `${(step / 3) * 100}%` }}
              />
            </div>
          </div>

          {/* Editing mode: allow clicking tabs to navigate */}
          <Tabs value={`step-${step}`} className="w-full valuation-tabs">
            <TabsList className="grid w-full grid-cols-1 sm:grid-cols-3 mb-8">
              <TabsTrigger 
                value="step-1" 
                disabled={!isEditing && step !== 1}
                onClick={() => isEditing && setStep(1)}
                className="text-xs sm:text-sm"
              >
                Car Details
              </TabsTrigger>
              <TabsTrigger 
                value="step-2" 
                disabled={!isEditing && step !== 2}
                onClick={() => isEditing && setStep(2)}
                className="text-xs sm:text-sm"
              >
                Usage & Condition
              </TabsTrigger>
              <TabsTrigger 
                value="step-3" 
                disabled={!isEditing && step !== 3}
                onClick={() => isEditing && setStep(3)}
                className="text-xs sm:text-sm"
              >
                Registration
              </TabsTrigger>
            </TabsList>
            
            <TabsContent value="step-1" className="car-details-step">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="make">Car Make <span className="text-red-500">*</span></Label>
                  <Select
                    value={selectedMake}
                    onValueChange={(value) => {
                      setSelectedMake(value);
                    }}
                  >
                    <SelectTrigger id="make" className={errors.make ? "border-red-500" : ""}>
                      <SelectValue placeholder="Select Car Make" />
                    </SelectTrigger>
                    <SelectContent>
                      {carMakes.map((make) => (
                        <SelectItem key={make.id} value={make.id}>
                          {make.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  {errors.make && <p className="text-xs text-red-500">{errors.make}</p>}
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="model">Car Model <span className="text-red-500">*</span></Label>
                  <Select
                    value={selectedModel}
                    onValueChange={(value) => {
                      setSelectedModel(value);
                    }}
                    disabled={!selectedMake || modelOptions.length === 0}
                  >
                    <SelectTrigger id="model" className={errors.model ? "border-red-500" : ""}>
                      <SelectValue placeholder={selectedMake ? (modelOptions.length > 0 ? "Select Car Model" : "No models available") : "Select Make first"} />
                    </SelectTrigger>
                    <SelectContent>
                      {modelOptions.length > 0 ? (
                        modelOptions.map((model) => (
                          <SelectItem key={model.id} value={model.id}>
                            {model.name}
                          </SelectItem>
                        ))
                      ) : (
                        <SelectItem value="unknown">I'm not sure</SelectItem>
                      )}
                    </SelectContent>
                  </Select>
                  {errors.model && <p className="text-xs text-red-500">{errors.model}</p>}
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="trim">Trim Level</Label>
                  <Select
                    value={selectedTrim}
                    onValueChange={(value) => {
                      setSelectedTrim(value);
                    }}
                    disabled={!selectedModel || trimOptions.length === 0}
                  >
                    <SelectTrigger id="trim">
                      <SelectValue placeholder={selectedModel ? (trimOptions.length > 0 ? "Select Trim Level" : "No trims available") : "Select Model first"} />
                    </SelectTrigger>
                    <SelectContent>
                      {trimOptions.length > 0 ? (
                        trimOptions.map((trim) => (
                          <SelectItem key={trim.id} value={trim.id}>
                            {trim.name}
                          </SelectItem>
                        ))
                      ) : (
                        <SelectItem value="unknown">I'm not sure</SelectItem>
                      )}
                    </SelectContent>
                  </Select>
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="variant">Variant</Label>
                  <Select
                    value={selectedVariant}
                    onValueChange={(value) => {
                      setSelectedVariant(value);
                      const v = variantOptions.find((opt) => opt.id === value);
                      if (v) {
                        const { fuelType: f, transmission: t } = inferFuelAndTransmission(v.name);
                        setFuelType(f);
                        setTransmission(t);
                      }
                    }}
                    disabled={!selectedTrim || variantOptions.length === 0}
                  >
                    <SelectTrigger id="variant">
                      <SelectValue placeholder={selectedTrim ? (variantOptions.length > 0 ? "Select Variant" : "No variants available") : "Select Trim first"} />
                    </SelectTrigger>
                    <SelectContent>
                      {variantOptions.length > 0 ? (
                        variantOptions.map((variant) => (
                          <SelectItem key={variant.id} value={variant.id}>
                            {variant.name}
                          </SelectItem>
                        ))
                      ) : (
                        <SelectItem value="unknown">I'm not sure</SelectItem>
                      )}
                    </SelectContent>
                  </Select>
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="year">Year of Manufacture <span className="text-red-500">*</span></Label>
                  <Select
                    value={year?.toString() || ""}
                    onValueChange={(value) => setYear(Number(value))}
                  >
                    <SelectTrigger id="year" className={errors.year ? "border-red-500" : ""}>
                      <SelectValue placeholder="Select Year" />
                    </SelectTrigger>
                    <SelectContent>
                      {years.map((y) => (
                        <SelectItem key={y} value={y.toString()}>
                          {y}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  {errors.year && <p className="text-xs text-red-500">{errors.year}</p>}
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="fuelType">Fuel Type <span className="text-red-500">*</span></Label>
                  <Select
                    value={fuelType}
                    onValueChange={setFuelType}
                  >
                    <SelectTrigger id="fuelType" className={errors.fuelType ? "border-red-500" : ""}>
                      <SelectValue placeholder="Select Fuel Type" />
                    </SelectTrigger>
                    <SelectContent>
                      {fuelTypeOptions.map((type) => (
                        <SelectItem key={type.id} value={type.id}>
                          {type.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  {errors.fuelType && <p className="text-xs text-red-500">{errors.fuelType}</p>}
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="transmission">Transmission <span className="text-red-500">*</span></Label>
                  <Select
                    value={transmission}
                    onValueChange={setTransmission}
                  >
                    <SelectTrigger id="transmission" className={errors.transmission ? "border-red-500" : ""}>
                      <SelectValue placeholder="Select Transmission" />
                    </SelectTrigger>
                    <SelectContent>
                      {transmissionOptions.map((type) => (
                        <SelectItem key={type.id} value={type.id}>
                          {type.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  {errors.transmission && <p className="text-xs text-red-500">{errors.transmission}</p>}
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="bodyType">Body Type <span className="text-red-500">*</span></Label>
                  <Select
                    value={bodyType}
                    onValueChange={setBodyType}
                  >
                    <SelectTrigger id="bodyType" className={errors.bodyType ? "border-red-500" : ""}>
                      <SelectValue placeholder="Select Body Type" />
                    </SelectTrigger>
                    <SelectContent>
                      {bodyTypes.map((type) => (
                        <SelectItem key={type.id} value={type.id}>
                          {type.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  {errors.bodyType && <p className="text-xs text-red-500">{errors.bodyType}</p>}
                </div>
              </div>
              
              <div className="flex justify-between mt-8 pt-6 border-t border-[#E2E8F0]">
                {isEditing && (
                  <Button type="button" variant="outline" className="valuation-prev-btn" onClick={() => { setIsEditing(false); recalculateAndUpdate(); }}>
                    Back to Results
                  </Button>
                )}
                <div className={isEditing ? "" : "ml-auto"}>
                  {isEditing ? (
                    <Button type="submit" className="valuation-next-btn">
                      Update Valuation
                    </Button>
                  ) : (
                    <Button type="button" onClick={nextStep} className="valuation-next-btn">
                      Next Step
                    </Button>
                  )}
                </div>
              </div>
            </TabsContent>
            
            <TabsContent value="step-2">
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="kilometers">Kilometers Driven <span className="text-red-500">*</span></Label>
                    <Input
                      id="kilometers"
                      type="text"
                      inputMode="numeric"
                      placeholder="e.g. 45,000"
                      value={kilometersDisplay}
                      onChange={handleKilometersChange}
                      className={errors.kilometers ? "border-red-500" : ""}
                    />
                    {errors.kilometers && <p className="text-xs text-red-500">{errors.kilometers}</p>}
                    <div className="flex justify-between text-xs">
                      <span className="text-muted-foreground">Total kilometers driven</span>
                      {kilometers && (
                        <span className="text-primary font-medium">{formatKilometersInWords(parseInt(kilometers, 10))}</span>
                      )}
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="purchasePrice">Purchase Price <span className="text-red-500">*</span></Label>
                    <Input
                      id="purchasePrice"
                      type="text"
                      inputMode="numeric"
                      placeholder="e.g. 8,00,000"
                      value={purchasePriceDisplay}
                      onChange={handlePurchasePriceChange}
                      className={errors.purchasePrice ? "border-red-500" : ""}
                    />
                    {errors.purchasePrice && <p className="text-xs text-red-500">{errors.purchasePrice}</p>}
                    <div className="flex justify-between text-xs">
                      <span className="text-muted-foreground">Enter the price at which you purchased the vehicle (in INR)</span>
                      {purchasePrice && (
                        <span className="text-primary font-medium">{formatInWords(parseInt(purchasePrice, 10))}</span>
                      )}
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="ownerNumber">Number of Owners <span className="text-red-500">*</span></Label>
                    <Select
                      value={ownerNumber.toString()}
                      onValueChange={(value) => setOwnerNumber(Number(value))}
                    >
                      <SelectTrigger id="ownerNumber" className={errors.ownerNumber ? "border-red-500" : ""}>
                        <SelectValue placeholder="Select Number of Owners" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="1">1st Owner</SelectItem>
                        <SelectItem value="2">2nd Owner</SelectItem>
                        <SelectItem value="3">3rd Owner</SelectItem>
                        <SelectItem value="4">4+ Owners</SelectItem>
                      </SelectContent>
                    </Select>
                    {errors.ownerNumber && <p className="text-xs text-red-500">{errors.ownerNumber}</p>}
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="condition">Overall Condition <span className="text-red-500">*</span></Label>
                    <Select
                      value={condition}
                      onValueChange={(value) => setCondition(value as VehicleCondition)}
                    >
                      <SelectTrigger id="condition" className={errors.condition ? "border-red-500" : ""}>
                        <SelectValue placeholder="Select Condition" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="excellent">Excellent - Like New</SelectItem>
                        <SelectItem value="good">Good - Minor Wear & Tear</SelectItem>
                        <SelectItem value="fair">Fair - Noticeable Wear & Tear</SelectItem>
                        <SelectItem value="poor">Poor - Significant Issues</SelectItem>
                      </SelectContent>
                    </Select>
                    {errors.condition && <p className="text-xs text-red-500">{errors.condition}</p>}
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="usageType">Usage Type</Label>
                    <Select
                      value={usageType}
                      onValueChange={setUsageType}
                    >
                      <SelectTrigger id="usageType">
                        <SelectValue placeholder="Select Usage Type" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="daily">Daily Driver</SelectItem>
                        <SelectItem value="occasional">Occasional Use</SelectItem>
                        <SelectItem value="weekend">Weekend Car</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                
                <Separator />
                
                <div className="space-y-4">
                  <h3 className="text-lg font-medium">Vehicle History & Condition</h3>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="flex items-center justify-between">
                      <Label htmlFor="accidentHistory" className="cursor-pointer">
                        Any accident history?
                      </Label>
                      <Switch
                        id="accidentHistory"
                        checked={accidentHistory}
                        onCheckedChange={setAccidentHistory}
                      />
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <Label htmlFor="serviceRecords" className="cursor-pointer">
                        Complete service records available?
                      </Label>
                      <Switch
                        id="serviceRecords"
                        checked={serviceRecords}
                        onCheckedChange={setServiceRecords}
                      />
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <Label htmlFor="mechanicalIssues" className="cursor-pointer">
                        Any mechanical issues?
                      </Label>
                      <Switch
                        id="mechanicalIssues"
                        checked={mechanicalIssues}
                        onCheckedChange={setMechanicalIssues}
                      />
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <Label htmlFor="paintWork" className="cursor-pointer">
                        Any parts repainted?
                      </Label>
                      <Switch
                        id="paintWork"
                        checked={paintWork}
                        onCheckedChange={setPaintWork}
                      />
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <Label htmlFor="dents" className="cursor-pointer">
                        Any visible dents or scratches?
                      </Label>
                      <Switch
                        id="dents"
                        checked={dents}
                        onCheckedChange={setDents}
                      />
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="additionalNotes">Additional Notes (Optional)</Label>
                    <Textarea
                      id="additionalNotes"
                      placeholder="Any other details about your vehicle condition or history..."
                      maxLength={2000}
                      value={additionalNotes}
                      onChange={(e) => setAdditionalNotes(e.target.value)}
                      rows={3}
                    />
                  </div>
                </div>
              </div>
              
              <div className="flex justify-between mt-8 pt-6 border-t border-[#E2E8F0]">
                {isEditing ? (
                  <>
                    <Button type="button" variant="outline" className="valuation-prev-btn" onClick={() => { setIsEditing(false); recalculateAndUpdate(); }}>
                      Back to Results
                    </Button>
                    <Button type="submit" className="valuation-next-btn">
                      Update Valuation
                    </Button>
                  </>
                ) : (
                  <>
                    <Button type="button" onClick={previousStep} className="valuation-prev-btn">
                      Previous Step
                    </Button>
                    <Button type="button" onClick={nextStep} className="valuation-next-btn">
                      Next Step
                    </Button>
                  </>
                )}
              </div>
            </TabsContent>
            
            <TabsContent value="step-3">
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="registrationState">Registration State / UT <span className="text-red-500">*</span></Label>
                    <SearchableSelect
                      id="registrationState"
                      value={registrationState}
                      onChange={setRegistrationState}
                      placeholder="Select State / UT"
                      searchPlaceholder="Search state or UT..."
                      emptyMessage="No state found"
                      className={errors.registrationState ? "border-red-500" : ""}
                      options={states.map((state) => ({
                        value: state.id,
                        label: `${state.name} (${state.prefix})`,
                      }))}
                    />
                    {errors.registrationState && <p className="text-xs text-red-500">{errors.registrationState}</p>}
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="registrationCity">Registration City <span className="text-red-500">*</span></Label>
                    <SearchableSelect
                      id="registrationCity"
                      value={registrationCity}
                      onChange={setRegistrationCity}
                      disabled={!registrationState}
                      placeholder={registrationState ? "Select City" : "Select State first"}
                      searchPlaceholder="Search city..."
                      emptyMessage="No city found"
                      className={errors.registrationCity ? "border-red-500" : ""}
                      options={cityOptions.map((city) => ({ value: city.id, label: city.name }))}
                    />
                    {errors.registrationCity && <p className="text-xs text-red-500">{errors.registrationCity}</p>}
                  </div>
                  
                  
                  <div className="space-y-2 md:col-span-2">
                    <Label htmlFor="registrationNumber">Registration Number <span className="text-red-500">*</span></Label>
                    <NumberPlateInput
                      id="registrationNumber"
                      value={registrationNumber}
                      meta={plateMeta}
                      onChange={handleRegistrationNumberChange}
                      error={errors.registrationNumber}
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="insuranceType">Insurance Type</Label>
                    <Select
                      value={insuranceType}
                      onValueChange={setInsuranceType}
                    >
                      <SelectTrigger id="insuranceType">
                        <SelectValue placeholder="Select Insurance Type" />
                      </SelectTrigger>
                      <SelectContent>
                        {insuranceTypes.map((type) => (
                          <SelectItem key={type.id} value={type.id}>
                            {type.name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <p className="text-xs text-gray-500">Select your current insurance type</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-3 p-4 rounded-xl bg-amber-50 border border-amber-200">
                  <AlertCircle className="h-5 w-5 text-[#D97706] shrink-0 mt-0.5" />
                  <div>
                    <Label htmlFor="challanPending">
                      <span className="font-medium text-[#0B1220]">Does your vehicle have any pending challans or fines?</span>
                    </Label>
                    <div className="flex items-center mt-2">
                      <Switch
                        id="challanPending"
                        checked={challanPending}
                        onCheckedChange={setChallanPending}
                      />
                      <span className="ml-2.5 text-sm text-[#475569]">
                        {challanPending ? "Yes, there are pending challans" : "No pending challans"}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="flex justify-between mt-8 pt-6 border-t border-[#E2E8F0]">
                {isEditing ? (
                  <>
                    <Button type="button" variant="outline" className="valuation-prev-btn" onClick={() => { setIsEditing(false); recalculateAndUpdate(); }}>
                      Back to Results
                    </Button>
                    <Button type="submit" className="valuation-next-btn">
                      Update Valuation
                    </Button>
                  </>
                ) : (
                  <>
                    <Button type="button" onClick={previousStep} className="valuation-prev-btn">
                      Previous Step
                    </Button>
                    <Button type="submit" className="valuation-next-btn">
                      Get Valuation
                    </Button>
                  </>
                )}
              </div>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </form>
  );
};

export default CarValuationForm;
