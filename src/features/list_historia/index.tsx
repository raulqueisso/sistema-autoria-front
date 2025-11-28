'use client';

import { Historia } from "@/lib/entities/historia.type";
import Card from '@/components/card';
import cardStyles from '@/components/card/card.module.css';
import Link from "next/link";

export default function ListHistoriaPage({data}:{data:Historia[]}){
    return (
    <div>
        
        {data.map((value) => {
                return (
                    <div key={value.id}>
                        <Link href={`/historias/${value.id}`}>
                            <Card>
                                <h1 className={cardStyles.itemTitle}>{value.titulo}</h1>
                            </Card>
                        </Link>
                    </div>
                )
            })
        }

    </div> 
    );
}