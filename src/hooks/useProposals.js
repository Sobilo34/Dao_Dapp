
import React, { useEffect, useMemo, useState } from "react";
import { usePublicClient } from "wagmi";
import { QUADRATIC_GOVERNANCE_VOTING_CONTRACT_ABI } from "../config/ABI";
import useProposalCount from "./useProposalCount";


const useProposals = () => {
    const [proposals, setProposals] = useState([]);
    const publicClient = usePublicClient();
    const proposalCount = useProposalCount();

    useEffect(() => {
        const fetchProposals = async () => {
            if (proposalCount === undefined || proposalCount === null) return;
            const contractAddress = import.meta.env.VITE_QUADRATIC_GOVERNANCE_VOTING_CONTRACT;
            const abi = QUADRATIC_GOVERNANCE_VOTING_CONTRACT_ABI;
            try {
                const proposalPromises = [];
                for (let i = 0; i < Number(proposalCount); i++) {
                    proposalPromises.push(
                        publicClient.readContract({
                            address: contractAddress,
                            abi,
                            functionName: "proposals",
                            args: [i],
                        })
                    );
                }
                const allProposals = await Promise.all(proposalPromises);
                setProposals(allProposals);
            } catch (error) {
                console.error("Error fetching proposals:", error);
                setProposals([]);
            }
        };
        fetchProposals();
    }, [publicClient, proposalCount]);

    return useMemo(() => proposals, [proposals]);
};

export default useProposals;
