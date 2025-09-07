import { GOVERNANCE_TOKEN_ABI } from "../config/ABI";

export const wagmiContractConfig = {
  address: import.meta.env.VITE_GOVERNANCE_TOKEN,
  abi: GOVERNANCE_TOKEN_ABI
};