import { toast } from "sonner";
export const ToDollar=(number)=>{
    return '$'+number;
}
export const ToLocaleDate=(item)=>{
    return new Date(item).toLocaleString()
}
export const Total=(items)=>{
    return  items.reduce(
        (acc, x) => acc + (x.price * x.quantity),
        0
    );
}

export const ValidateStringToNumber=(qty)=>{
      qty = Number(qty);

    // Validate quantity
    if (!Number.isInteger(qty) || qty <= 0) {
        toast.error("Please enter a valid quantity.");
        return;
    }
    return qty
}