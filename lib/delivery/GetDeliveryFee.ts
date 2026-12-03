import { local_states } from "@/data/location";

export function GetDeliveryFee(
  stateId: string,
  city: string
): number {
  const selectedState = local_states.find(
    (state) => state.id === stateId
  );

  if (!selectedState || !city.trim()) {
    return 0;
  }

  if (selectedState.name === "Lagos") {
    return 3500;
  }

  return 8500;
}