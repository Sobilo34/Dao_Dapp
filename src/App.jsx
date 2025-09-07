import { useState, useEffect } from 'react';
import AppLayout from "./components/Layout";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent } from "@/components/ui/card";
import ProposalCard from "./components/ProposalCard";
import useChairPerson from "./hooks/useChairPerson";

import { getBalance } from '@wagmi/core'
import { config } from "./components/CreateProposalModal/config"
import useGetProposals from "./hooks/useGetProposals";


function App() {
    const chairPerson = useChairPerson();
    const [balance, setBalance] = useState(null);
    const { proposals } = useGetProposals();

    console.log("Proposals from useGetProposals:", proposals);

    // You may need to adjust the filtering logic based on the actual proposal object structure returned from the contract
    const activePropsals = proposals.filter(
        (proposal) => !proposal.executed && Number(proposal.deadline) * 1000 >= Date.now()
    );
    const inActiveProposals = proposals.filter(
        (proposal) => proposal.executed || Number(proposal.deadline) * 1000 < Date.now()
    );

    useEffect(() => {
        const fetchBalance = async () => {
            try {
                const balanceResult = await getBalance(config, {
                    address: `${import.meta.env.VITE_QUADRATIC_GOVERNANCE_VOTING_CONTRACT}`,
                });
                setBalance(balanceResult);
            } catch (error) {
                console.error('Error fetching balance:', error);
            }
        };
        fetchBalance();
    }, []);

    return (
        <AppLayout chairPersonAddress={chairPerson}>
            <div className="flex w-full flex-col gap-6 ">
                <Tabs defaultValue="active" className="mt-4  justify-between items-center">
                    <TabsList>
                        <TabsTrigger value="active" className="cursor-pointer">
                            Active
                        </TabsTrigger>
                        <TabsTrigger
                            value="inactive"
                            className="cursor-pointer"
                        >
                            InActive
                        </TabsTrigger>
                    </TabsList>

                    <Card className="w-200 max-w-200  items-center justify-center mt-4">
                        <CardContent>
                            <p>Governance Token Balance: {balance ? balance.formatted : 'Loading...'} {balance?.symbol || ''}</p>
                        </CardContent>
                    </Card>

                    <TabsContent value="active">
                        {activePropsals.length === 0 ? (
                            <span>No active proposals</span>
                        ) : (
                            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 mx-auto">
                                {activePropsals.map((p) => (
                                    <ProposalCard
                                        key={p.id}
                                        {...p}
                                        handleVote={() => {}}
                                    />
                                ))}
                            </div>
                        )}
                    </TabsContent>
                    <TabsContent value="inactive">
                        {inActiveProposals.length === 0 ? (
                            <span>No inactive proposals</span>
                        ) : (
                            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 mx-auto">
                                {inActiveProposals.map((p) => (
                                    <ProposalCard
                                        key={p.id}
                                        {...p}
                                        handleVote={() => {}}
                                    />
                                ))}
                            </div>
                        )}
                    </TabsContent>
                </Tabs>
            </div>
        </AppLayout>
    );
}

export default App;
