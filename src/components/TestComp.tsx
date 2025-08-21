'use client'
import Paper from "@mui/material/Paper";
import { DatePicker } from "@mui/x-date-pickers";
import { useState } from "react";

export default function TestComp() {
    const [date, setDate] = useState<Date | null>(new Date(2025, 7, 21));

    return (
        <Paper sx={{ p: 2 }}>
            <DatePicker value={date} onChange={setDate} />
        </Paper>
    )
}