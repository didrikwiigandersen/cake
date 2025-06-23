'use client'

import { useEditor, EditorContent } from '@tiptap/react'
import { useState, useCallback, forwardRef, useImperativeHandle } from 'react'
import StarterKit from '@tiptap/starter-kit'
import Underline from '@tiptap/extension-underline'
import Link from '@tiptap/extension-link'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover'
import { cn } from '@/lib/utils'
import { 
    Bold, 
    Italic, 
    Underline as UnderlineIcon, 
    Link as LinkIcon, 
    Unlink,
    Smile
} from 'lucide-react'

interface TextEditor2Props {
    onChange?: (html: string) => void
    defaultValue?: string
    placeholder?: string
}

export interface TextEditor2Ref {
    getHTML: () => string
    setHTML: (html: string) => void
    isEmpty: () => boolean
}

const TextEditor2 = forwardRef<TextEditor2Ref, TextEditor2Props>(({ 
    onChange, 
    defaultValue = '', 
    placeholder = 'Describe your event...' 
}, ref) => {
    const [linkUrl, setLinkUrl] = useState('')
    const [isLinkPopoverOpen, setIsLinkPopoverOpen] = useState(false)

    const editor = useEditor({
        extensions: [
            StarterKit.configure({
                heading: false,
                blockquote: false,
                codeBlock: false,
                hardBreak: false,
                code: false,
            }),
            Underline,
            Link.configure({
                openOnClick: false,
                HTMLAttributes: {
                    class: 'text-blue-600 underline hover:text-blue-800 cursor-pointer',
                },
            }),
        ],
        content: defaultValue || '',
        autofocus: true,
        immediatelyRender: false,
        injectCSS: false,
        editorProps: {
            attributes: {
                class: 'border-none focus:outline-none min-h-[150px] px-4 py-3',
                'data-placeholder': placeholder,
            }
        },
        onUpdate: ({ editor }) => {
            const html = editor.getHTML()
            onChange?.(html)
        }
    })

    // Expose methods via ref
    useImperativeHandle(ref, () => ({
        getHTML: () => editor?.getHTML() || '',
        setHTML: (html: string) => editor?.commands.setContent(html),
        isEmpty: () => editor?.isEmpty || true
    }))

    const addLink = useCallback(() => {
        if (!linkUrl) return
        
        const previousUrl = editor?.getAttributes('link').href
        
        // Empty
        if (linkUrl === '') {
            editor?.chain().focus().extendMarkRange('link').unsetLink().run()
            return
        }

        // Update link
        editor?.chain().focus().extendMarkRange('link').setLink({ href: linkUrl }).run()
        
        setLinkUrl('')
        setIsLinkPopoverOpen(false)
    }, [editor, linkUrl])

    const removeLink = useCallback(() => {
        editor?.chain().focus().unsetLink().run()
        setIsLinkPopoverOpen(false)
    }, [editor])

    // Common emoji shortcuts - users can also just type emojis directly
    const insertEmoji = (emoji: string) => {
        editor?.chain().focus().insertContent(emoji).run()
    }

    const commonEmojis = ['😀', '😂', '❤️', '👍', '🎉', '🔥', '✨', '🎵', '🍕', '☀️']

    if (!editor) {
        return <div>Loading editor...</div>
    }

    return (
        <div className="flex flex-col gap-4">
            {/* Toolbar */}
            <div className="flex flex-wrap gap-2 p-2 border rounded-md bg-muted/30">
                {/* Text formatting */}
                <div className="flex gap-1">
                    <Button
                        type="button"
                        variant={editor.isActive('bold') ? 'default' : 'ghost'}
                        size="sm"
                        onClick={() => editor.chain().focus().toggleBold().run()}
                        className="h-8 w-8 p-0"
                        title="Bold"
                    >
                        <Bold className="h-4 w-4" />
                    </Button>

                    <Button
                        type="button"
                        variant={editor.isActive('italic') ? 'default' : 'ghost'}
                        size="sm"
                        onClick={() => editor.chain().focus().toggleItalic().run()}
                        className="h-8 w-8 p-0"
                        title="Italic"
                    >
                        <Italic className="h-4 w-4" />
                    </Button>

                    <Button
                        type="button"
                        variant={editor.isActive('underline') ? 'default' : 'ghost'}
                        size="sm"
                        onClick={() => editor.chain().focus().toggleUnderline().run()}
                        className="h-8 w-8 p-0"
                        title="Underline"
                    >
                        <UnderlineIcon className="h-4 w-4" />
                    </Button>
                </div>

                {/* Link */}
                <Popover open={isLinkPopoverOpen} onOpenChange={setIsLinkPopoverOpen}>
                    <PopoverTrigger asChild>
                        <Button
                            type="button"
                            variant={editor.isActive('link') ? 'default' : 'ghost'}
                            size="sm"
                            className="h-8 w-8 p-0"
                            title="Add Link"
                        >
                            <LinkIcon className="h-4 w-4" />
                        </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-80">
                        <div className="grid gap-4">
                            <div className="space-y-2">
                                <h4 className="font-medium leading-none">Add Link</h4>
                                <p className="text-sm text-muted-foreground">
                                    Enter the URL for your link
                                </p>
                            </div>
                            <div className="grid gap-2">
                                <Label htmlFor="link-url">URL</Label>
                                <Input
                                    id="link-url"
                                    placeholder="https://example.com"
                                    value={linkUrl}
                                    onChange={(e) => setLinkUrl(e.target.value)}
                                    onKeyDown={(e) => {
                                        if (e.key === 'Enter') {
                                            e.preventDefault()
                                            addLink()
                                        }
                                    }}
                                />
                            </div>
                            <div className="flex gap-2">
                                <Button onClick={addLink} size="sm" className="flex-1">
                                    Add Link
                                </Button>
                                {editor.isActive('link') && (
                                    <Button onClick={removeLink} variant="outline" size="sm">
                                        <Unlink className="h-4 w-4" />
                                    </Button>
                                )}
                            </div>
                        </div>
                    </PopoverContent>
                </Popover>

                {/* Emojis */}
                <Popover>
                    <PopoverTrigger asChild>
                        <Button
                            type="button"
                            variant="ghost"
                            size="sm"
                            className="h-8 w-8 p-0"
                            title="Add Emoji"
                        >
                            <Smile className="h-4 w-4" />
                        </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-64">
                        <div className="grid gap-4">
                            <div className="space-y-2">
                                <h4 className="font-medium leading-none">Quick Emojis</h4>
                                <p className="text-sm text-muted-foreground">
                                    Click to insert, or type emojis directly
                                </p>
                            </div>
                            <div className="grid grid-cols-5 gap-2">
                                {commonEmojis.map((emoji, index) => (
                                    <Button
                                        key={index}
                                        type="button"
                                        variant="ghost"
                                        size="sm"
                                        className="h-8 w-8 p-0 text-lg"
                                        onClick={() => insertEmoji(emoji)}
                                    >
                                        {emoji}
                                    </Button>
                                ))}
                            </div>
                        </div>
                    </PopoverContent>
                </Popover>
            </div>

            {/* Editor */}
            <div className={cn(
                "border-input flex w-full rounded-md border bg-transparent shadow-sm transition-[color,box-shadow]",
                "focus-within:border-ring focus-within:ring-ring/50 focus-within:ring-[3px]",
                "dark:bg-input/30"
            )}>
                <EditorContent editor={editor} className="w-full" />
            </div>
        </div>
    )
})

TextEditor2.displayName = 'TextEditor2'

export default TextEditor2