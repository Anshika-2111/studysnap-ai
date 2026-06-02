'use client'
import { useState } from 'react'
import { motion } from 'framer-motion'
import { useDropzone } from 'react-dropzone'
import { Upload, Loader2, PlayCircle, FileText, CheckCircle, Sparkles } from 'lucide-react'
import { toast } from 'sonner'
import { useRouter } from 'next/navigation'

const markTypes = ['2 Marks', '5 Marks', '10 Marks', 'Detailed Notes']
const formats = ['Bullet Points', 'Paragraph', 'Flashcards', 'Viva Style']

export default function UploadPage() {
  const [mode, setMode] = useState<'pdf' | 'youtube'>('pdf')
  const [youtubeUrl, setYoutubeUrl] = useState('')
  const [selectedMarks, setSelectedMarks] = useState('5 Marks')
  const [selectedFormat, setSelectedFormat] = useState('Bullet Points')
  const [loading, setLoading] = useState(false)
  const [file, setFile] = useState<File | null>(null)
  const [generatedNotes, setGeneratedNotes] = useState('')
  const router = useRouter()

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    accept: { 'application/pdf': ['.pdf'] },
    maxFiles: 1,
    onDrop: (files) => {
      setFile(files[0])
      toast.success(`${files[0].name} uploaded!`)
    }
  })

  const handleGenerate = async () => {
    if (mode === 'pdf' && !file) {
      toast.error('Please upload a PDF first!')
      return
    }
    if (mode === 'youtube' && !youtubeUrl) {
      toast.error('Please enter a YouTube URL!')
      return
    }

    setLoading(true)
    setGeneratedNotes('')

    try {
      let content = ''

      if (mode === 'youtube') {
        content = `YouTube Video URL: ${youtubeUrl}
        Please generate comprehensive study notes about the topic that would typically be covered in a YouTube educational video about this subject.`
      } else {
        content = `PDF file: ${file?.name}
        Please generate comprehensive study notes covering the key concepts that would be in this educational document.`
      }

      const res = await fetch('/api/generate-notes', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          content,
          format: selectedFormat,
          marksType: selectedMarks,
        }),
      })

      const data = await res.json()

      if (data.success) {
        setGeneratedNotes(data.notes)
        toast.success('Notes generated successfully! 🎉')
      } else {
        toast.error('Failed to generate notes. Try again!')
      }
    } catch (error) {
      toast.error('Something went wrong!')
    }

    setLoading(false)
  }

  return (
    <div className="max-w-3xl mx-auto space-y-8">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-3xl font-bold text-white"
          style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
          Upload Content
        </h1>
        <p className="text-gray-400 mt-1">Upload a PDF or paste a YouTube link to generate AI notes</p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="flex gap-3"
      >
        {(['pdf', 'youtube'] as const).map((m) => (
          <button
            key={m}
            onClick={() => setMode(m)}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-xl font-medium transition-all ${
              mode === m ? 'gradient-bg text-white' : 'glass text-gray-400 hover:text-white'
            }`}
          >
            {m === 'pdf' ? <FileText className="w-4 h-4" /> : <PlayCircle className="w-4 h-4" />}
            {m === 'pdf' ? 'Upload PDF' : 'YouTube Link'}
          </button>
        ))}
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        {mode === 'pdf' ? (
          <div
            {...getRootProps()}
            className={`border-2 border-dashed rounded-2xl p-12 text-center cursor-pointer transition-all ${
              isDragActive
                ? 'border-purple-500 bg-purple-500/10'
                : file
                ? 'border-green-500 bg-green-500/10'
                : 'border-white/10 hover:border-purple-500/50 hover:bg-white/5'
            }`}
          >
            <input {...getInputProps()} />
            {file ? (
              <div className="flex flex-col items-center gap-3">
                <CheckCircle className="w-12 h-12 text-green-400" />
                <p className="text-green-400 font-medium">{file.name}</p>
                <p className="text-gray-500 text-sm">Click to change file</p>
              </div>
            ) : (
              <div className="flex flex-col items-center gap-3">
                <Upload className="w-12 h-12 text-gray-500" />
                <p className="text-white font-medium">Drop your PDF here</p>
                <p className="text-gray-500 text-sm">or click to browse files</p>
              </div>
            )}
          </div>
        ) : (
          <div className="relative">
            <PlayCircle className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="url"
              placeholder="https://youtube.com/watch?v=..."
              value={youtubeUrl}
              onChange={(e) => setYoutubeUrl(e.target.value)}
              className="w-full bg-white/5 border border-white/10 text-white placeholder-gray-500 rounded-xl pl-12 pr-4 py-4 focus:outline-none focus:border-purple-500 transition-colors"
            />
          </div>
        )}
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="grid grid-cols-1 md:grid-cols-2 gap-6"
      >
        <div className="glass rounded-2xl p-5">
          <label className="text-white font-medium block mb-4">Answer Length</label>
          <div className="grid grid-cols-2 gap-2">
            {markTypes.map((m) => (
              <button
                key={m}
                onClick={() => setSelectedMarks(m)}
                className={`py-2.5 px-3 rounded-xl text-sm font-medium transition-all ${
                  selectedMarks === m
                    ? 'gradient-bg text-white'
                    : 'bg-white/5 text-gray-400 hover:text-white hover:bg-white/10'
                }`}
              >
                {m}
              </button>
            ))}
          </div>
        </div>

        <div className="glass rounded-2xl p-5">
          <label className="text-white font-medium block mb-4">Output Format</label>
          <div className="grid grid-cols-2 gap-2">
            {formats.map((f) => (
              <button
                key={f}
                onClick={() => setSelectedFormat(f)}
                className={`py-2.5 px-3 rounded-xl text-sm font-medium transition-all ${
                  selectedFormat === f
                    ? 'gradient-bg text-white'
                    : 'bg-white/5 text-gray-400 hover:text-white hover:bg-white/10'
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>
      </motion.div>

      <motion.button
        onClick={handleGenerate}
        disabled={loading}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        className="w-full gradient-bg text-white py-4 rounded-xl font-semibold text-lg disabled:opacity-50 flex items-center justify-center gap-3 shadow-lg shadow-purple-500/25"
      >
        {loading ? (
          <>
            <Loader2 className="w-5 h-5 animate-spin" />
            Generating AI Notes...
          </>
        ) : (
          <>
            <Sparkles className="w-5 h-5" />
            Generate AI Notes
          </>
        )}
      </motion.button>

      {/* Generated Notes Display */}
      {generatedNotes && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass rounded-2xl p-6"
        >
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-white font-semibold text-lg flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-purple-400" />
              Generated Notes
            </h2>
            <button
              onClick={() => {
                navigator.clipboard.writeText(generatedNotes)
                toast.success('Copied to clipboard!')
              }}
              className="glass text-gray-400 hover:text-white px-3 py-1.5 rounded-lg text-sm transition-colors"
            >
              Copy
            </button>
          </div>
          <div className="bg-white/5 rounded-xl p-5">
            {generatedNotes.split('\n').map((line, i) => (
              <p key={i} className="text-gray-300 text-sm py-0.5 leading-relaxed">
                {line}
              </p>
            ))}
          </div>
        </motion.div>
      )}
    </div>
  )
}