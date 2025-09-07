import React, { useEffect, useMemo, useState } from "react";
import { usePublicClient } from "wagmi";
import { QUADRATIC_GOVERNANCE_VOTING_CONTRACT_ABI } from "../config/ABI";

const useProposalCount = () => {
    const [proposalCount, setProposalCount] = useState();
    const publicClient = usePublicClient();

    useEffect(() => {
        (async () => {
            const result = await publicClient.readContract({
                address: import.meta.env
                    .VITE_QUADRATIC_GOVERNANCE_VOTING_CONTRACT,
                abi: QUADRATIC_GOVERNANCE_VOTING_CONTRACT_ABI,
                functionName: "getProposalCount",
            });
            setProposalCount(result);
        })();
    }, [publicClient]);

    return useMemo(() => proposalCount, [proposalCount]);
};

export default useProposalCount;
