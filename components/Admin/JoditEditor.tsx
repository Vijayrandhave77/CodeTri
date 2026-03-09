"use client";

import dynamic from "next/dynamic";
import { useRef } from "react";

// Use dynamic import for JoditReact to avoid SSR issues
const JoditEditor = dynamic(() => import("jodit-react"), { ssr: false }) as any;

interface JoditTextEditorProps {
    initialValues: string;
    setInitialValues: (value: string) => void;
}

export default function JoditTextEditor({ initialValues, setInitialValues }: JoditTextEditorProps) {
    const editor = useRef(null);

    return (
        <div className="jodit-editor-wrapper">
            <JoditEditor
                ref={editor}
                value={initialValues}
                onBlur={(newContent: string) => setInitialValues(newContent)}
            />
        </div>
    );
}
