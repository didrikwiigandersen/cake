'use client'

import { useEditor, EditorContent } from '@tiptap/react'

import StarterKit from '@tiptap/starter-kit'
import Underline from '@tiptap/extension-underline'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

export default function TextEditor() {

    const editor = useEditor({
        extensions: [
           StarterKit.configure({
            heading: {
                levels: [1, 2, 3, 4, 5, 6]
            },
            blockquote: false,
            codeBlock: false,
            hardBreak: false,
            code: false,
           }),
           Underline
        ],
        content: '<p>Describe your event...</p>',
        autofocus: true,
        injectCSS: false,
        editorProps: {
            attributes: {
                class: 'border-none focus:outline-none min-h-[100px] px-3 py-2'
            }
        }
    })

    return (
        <div className="flex flex-col gap-4">
            <div className="flex gap-4">
                {/* Bold */}
                <Button
                    variant={editor?.isActive('bold') ? 'default' : 'secondary'}
                    size="sm"
                    onClick={() => editor?.chain().focus().toggleBold().run()}
                    className="w-fit"
                >
                    Bold
                </Button>

                {/* Italic */}
                <Button
                    variant={editor?.isActive('italic') ? 'default' : 'secondary'}
                    size="sm"
                    onClick={() => editor?.chain().focus().toggleItalic().run()}
                    className="w-fit"
                >
                    Italic
                </Button>


                {/* Underline */}
                <Button
                    variant={editor?.isActive('underline') ? 'default' : 'secondary'}
                    size="sm"
                    onClick={() => editor?.chain().focus().toggleUnderline().run()}
                    className="w-fit"
                >
                    Underline
                </Button>

                {/* Font Size */}

                

                {/* Link Popover */}



            </div>
            <div className={cn(
                "border-input flex w-full rounded-md border bg-transparent shadow-xs transition-[color,box-shadow]",
                "focus-within:border-ring focus-within:ring-ring/50 focus-within:ring-[3px]",
                "dark:bg-input/30"
            )}>
                <EditorContent editor={editor} className="w-full" />
            </div>
        </div>
    )
}