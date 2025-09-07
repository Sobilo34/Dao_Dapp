import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";
import { isAddress } from "viem";

export function cn(...inputs) {
    return twMerge(clsx(inputs));
}

export const shortenAddress = (address, length) => {
    if (!isAddress(address)) return "";

    return `${address.slice(0, length + 2)}...${address.slice(
        address.length - length
    )}`;
};

    // const handleSubmit = async (e) => {
    //     e.preventDefault();
        
    //     try {
    //         const [proposalResult, transferResult] = await Promise.all([
    //             createProposal(
    //                 description,
    //                 recipient,
    //                 parseEther(amount),
    //                 deadline.valueOf() / 1000
    //             ),
    //             simulateContract(config, {
    //                 abi: GOVERNANCE_TOKEN_ABI,
    //                 address: '0x2776C557702e297fb25603c89604683DDD5F5023',
    //                 functionName: 'transferFrom',
    //                 args: ["0x4e94F8Dfc57dF2f1433e3679f6Bcb427aF73f1ce", recipient, parseUnits(amount, 18)],
    //             })
    //         ]);
    //         const hash = await writeContract(config, request)
    //         console.log("Transfer simulation result:", transferResult)
    //         console.log("Proposal Creation Result", proposalResult)
    //         console.log('Both operations successful');
    //     } catch (error) {
    //         console.error('Error in submission process:', error);
    //     }
    // };