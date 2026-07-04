import { useState } from "react"
import type { Sheet, SheetTypes } from "../../shared/sheet/sheet"
import { useDraggable, DndContext, useDroppable, closestCenter } from "@dnd-kit/core";
import { useNavigate } from "react-router-dom";
import api from "../../api/client";

type FieldNode = {
    id: string,
    name: string,
    type: SheetTypes,
    children?: FieldNode[],
}

export default function Builder() {
    const [nodes, setNodes] = useState<FieldNode[]>([]);
    const [templateName, setTemplateName] = useState('');
    const navigate = useNavigate();

    function handleDragEnd(event: any) {
        const { active, over } = event;
        if (!over) return;

        const type = active.data.current.type as SheetTypes;
        const dropzoneId = over.id as string;

        const newNode: FieldNode = {
            id: crypto.randomUUID(),
            name: "",
            type,
            children: type === "section" ? [] : undefined,
        };

        if (dropzoneId === "dropzone-root") {
            setNodes(prev => [...prev, newNode]);
        } else {
            const parentId = dropzoneId.replace("dropzone-", "");
            setNodes(prev => insertIntoSection(prev, parentId, newNode));
        }
    }

    async function handleSubmit() {
        if (!templateName.trim()) {
            alert("Template name must exist ;-;");
            return
        }

        if (isNamesInvalid(nodes)) {
            alert("Name can't be empty or same.");
            return;
        }
        const sheet = nodesToSheet(nodes);
        const r = await api.post('/sheet/', {
            name: templateName,
            schema: sheet,
            is_public: true
        });

        if (r.success) {
            alert(`Template created, ID: ${r.data}`);
        } else {
            alert(r.error);
        }
    }

    function handleNameChange(id: string, name: string) {
        setNodes(prev => updateNodeName(prev, id, name));
    }

    return (
        <DndContext onDragEnd={handleDragEnd} collisionDetection={closestCenter}>
            <div className="sh-b">
                <div className="sh-b-pallete">
                    <PaletteItem type="string" label="Text" />
                    <PaletteItem type="int" label="Integer" />
                    <PaletteItem type="maxedInt" label="Maxed Integer" />
                    <PaletteItem type="checkbox" label="CheckBox" />
                    <PaletteItem type="dice" label="Dice" />
                    <PaletteItem type="section" label="Section" />
                </div>
                <Canvas>
                    <input
                        placeholder="Template name"
                        value={templateName}
                        onChange={e => setTemplateName(e.target.value)}
                    />
                    {nodes.map(node => (
                        <NodeRenderer key={node.id} node={node} onNameChange={handleNameChange} />
                    ))}
                    <button onClick={handleSubmit}>Submit</button>
                </Canvas>
            </div>
        </DndContext>
    );
}

function PaletteItem({ type, label }: { type: SheetTypes, label: string }) {
    const { attributes, listeners, setNodeRef } = useDraggable({
        id: `palette-${type}`,
        data: { type },
    });

    return (
        <span ref={setNodeRef} {...listeners} {...attributes}>
            {label}
        </span>
    );
}

function Canvas({ children }: { children: React.ReactNode }) {
    const { setNodeRef } = useDroppable({ id: "dropzone-root" });

    return (
        <div ref={setNodeRef} className="sh-b-builder">
            {children}
        </div>
    );
}

type NodeRendererProps = {
    node: FieldNode,
    onNameChange: (id: string, name: string) => void,
}

function NodeRenderer({ node, onNameChange }: NodeRendererProps) {
    const dropzoneId = node.type === "section" ? `dropzone-${node.id}` : `noop-${node.id}`;
    const { setNodeRef } = useDroppable({ id: dropzoneId });

    if (node.type === "section") {
        return (
            <div className="sh-b-section">
                <input
                    placeholder="Section name"
                    value={node.name}
                    onChange={e => onNameChange(node.id, e.target.value)}
                />
                <div ref={setNodeRef} className="sh-b-section-body">
                    {node.children?.map(child => (
                        <NodeRenderer key={child.id} node={child} onNameChange={onNameChange} />
                    ))}
                </div>
            </div>
        );
    }

    return (
        <div className="sh-b-node">
            <span>{node.type}</span>
            <input
                placeholder="Field name"
                value={node.name}
                onChange={e => onNameChange(node.id, e.target.value)}
            />
        </div>
    );
}

function insertIntoSection(nodes: FieldNode[], parentId: string, newNode: FieldNode): FieldNode[] {
    return nodes.map(node => {
        if (node.id === parentId) {
            return { ...node, children: [...(node.children ?? []), newNode] };
        }
        if (node.children) {
            return { ...node, children: insertIntoSection(node.children, parentId, newNode) };
        }
        return node;
    });
}

function updateNodeName(nodes: FieldNode[], id: string, name: string): FieldNode[] {
    return nodes.map(node => {
        if (node.id === id) return { ...node, name };
        if (node.children) {
            return { ...node, children: updateNodeName(node.children, id, name) };
        }
        return node;
    });
}

function isNamesInvalid(nodes: FieldNode[]): boolean {
    const names = nodes.map(n => n.name);
    const hasDuplicates = names.some((name, i) => name !== "" && names.indexOf(name) !== i);

    return hasDuplicates || nodes.some(node =>
        node.name === "" || (node.children ? isNamesInvalid(node.children) : false)
    );
}

function nodesToSheet(nodes: FieldNode[]): Sheet[] {
    return nodes.map(node => {
        if (node.type === "section") {
            return {
                name: node.name,
                type: "section",
                data: nodesToSheet(node.children ?? []),
            };
        }
        return {
            name: node.name,
            type: node.type,
        };
    });
}
