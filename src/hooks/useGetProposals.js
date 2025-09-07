import React, { useEffect, useState } from "react";
import { useBlockNumber, usePublicClient } from "wagmi";
import { parseAbiItem } from "viem";

function useGetProposals() {
  const [proposals, setProposals] = useState([]);
  const block = useBlockNumber();
  const publicClient = usePublicClient();


  useEffect(() => {
    if (!block.data) return;

    async function getAllProposals() {
      const allProposals = await publicClient.getLogs({
        address: import.meta.env.VITE_QUADRATIC_GOVERNANCE_VOTING_CONTRACT,
        event: parseAbiItem(
          "event ProposalCreated(uint indexed proposalId, string description, address recipient, uint amount, uint deadline)"
        ),
        fromBlock: block.data - 100000n,
        toBlock: "latest",
      });

      const sortedEvent = allProposals
        .map((proposal) => proposal.args)
        .sort((a, b) => Number(b.proposalId) - Number(a.proposalId));
      setProposals(sortedEvent);
    }

    const unwatch = publicClient.watchEvent({
      address: import.meta.env.VITE_QUADRATIC_GOVERNANCE_VOTING_CONTRACT,
      event: parseAbiItem(
        "event ProposalCreated(uint indexed proposalId, string description, address recipient, uint amount, uint deadline)"
      ),
      onLogs: (newLogs) => {
        setProposals((prev) => [...prev, ...newLogs.map((log) => log.args)]);
      },
    });

    getAllProposals();

    return () => {
      unwatch();
    };
  }, [block.data, publicClient]);

  return { proposals, block };
}

export default useGetProposals;