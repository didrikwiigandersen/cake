'use client'

import { useEditor, EditorContent } from '@tiptap/react'

import StarterKit from '@tiptap/starter-kit'
import Underline from '@tiptap/extension-underline'
import { Button } from '@/components/ui/button'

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
                class: 'border-none focus:outline-none'
            }
        }
    })

    return (
        <div className="flex flex-col gap-4">
            <div className="flex gap-4">
                <Button
                    variant={editor?.isActive('bold') ? 'default' : 'secondary'}
                    size="sm"
                    onClick={() => editor?.chain().focus().toggleBold().run()}
                    className="w-fit"
                >
                    Bold
                </Button>

                <Button
                    variant={editor?.isActive('italic') ? 'default' : 'secondary'}
                    size="sm"
                    onClick={() => editor?.chain().focus().toggleItalic().run()}
                    className="w-fit"
                >
                    Italic
                </Button>


                <Button
                    variant={editor?.isActive('underline') ? 'default' : 'secondary'}
                    size="sm"
                    onClick={() => editor?.chain().focus().toggleUnderline().run()}
                    className="w-fit"
                >
                    Underline
                </Button>
            </div>
            <EditorContent editor={editor} />
        </div>
    )
}