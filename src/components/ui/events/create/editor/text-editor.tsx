'use client'

import { useEditor, EditorContent } from '@tiptap/react'

import StarterKit from '@tiptap/starter-kit'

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
           })
        ],
        content: '<p>Describe your event...</p>',
        autofocus: true,
        injectCSS: false,
        editorProps: {
            attributes: {
                class: 'border rounded-md p-2 prose prose-sm sm:prose lg:prose-lg xl:prose-2xl mx-auto focus:outline-none min-h-[200px] p-4'
            }
        }
    })

    return (
        <div>
            <EditorContent editor={editor} />
        </div>
    )
}