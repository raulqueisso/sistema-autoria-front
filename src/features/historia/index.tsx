'use client';

import { useState } from "react";
import { Historia } from "@/lib/entities/historia.type";
import Card from '@/components/card';
import cardStyles from '@/components/card/card.module.css';
import { Download } from "lucide-react";
import { useToast } from "@/lib/contexts/ToastContext";

export default function HistoriaPage({data}:{data:Historia[]}){


    return (
    <div>
        {data.map((value) => {
                return (
                    <div key={value.id}>
                        <Card>
                            <input id="historia_id" value={value.id} hidden readOnly></input>
                            <h1 className={cardStyles.pageTitle}>{value.titulo}</h1>
                        </Card>
                    </div>
                )
            })
        }

    </div> 
    );
}
