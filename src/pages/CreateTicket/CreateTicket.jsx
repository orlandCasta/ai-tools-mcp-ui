import { useNavigate } from 'react-router-dom'
import { useDispatch } from 'react-redux'
import { ArrowLeft, Lightbulb } from 'lucide-react'
import { addTicket } from '../../store/slices/ticketsSlice'
import { showNotification } from '../../store/slices/uiSlice'
import TicketForm from '../../components/TicketForm/TicketForm'
import { generateId } from '../../utils/helpers'
import { currentUser } from '../../data/mockData'

export default function CreateTicket() {
  const navigate = useNavigate()
  const dispatch = useDispatch()

  function handleSubmit(formData) {
    const now = new Date().toISOString()
    const newTicket = {
      id:          generateId('TKT'),
      title:       formData.title,
      description: formData.description,
      status:      formData.status,
      priority:    formData.priority,
      assignee:    formData.assignee,
      createdBy:   currentUser,
      createdAt:   now,
      updatedAt:   now,
      tags:        formData.tags,
      comments:    [],
      history: [
        { action: 'Ticket created', user: currentUser, date: now },
      ],
    }
    dispatch(addTicket(newTicket))
    dispatch(showNotification({ type: 'success', message: `Ticket ${newTicket.id} created successfully!` }))
    navigate(`/tickets/${newTicket.id}`)
  }

  return (
    <div className="p-6 max-w-3xl mx-auto">
      {/* Header */}
      <div className="mb-6">
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-sm text-slate-500 hover:text-slate-700 mb-4 transition-colors"
        >
          <ArrowLeft size={16} />
          Back
        </button>
        <h1 className="text-2xl font-bold text-slate-900">Create New Ticket</h1>
        <p className="text-slate-500 text-sm mt-1">
          Fill in the details below. Use AI assistance to improve your description.
        </p>
      </div>

      {/* Tips */}
      <div className="flex items-start gap-3 p-4 bg-amber-50 rounded-xl border border-amber-200 mb-6">
        <Lightbulb size={16} className="text-amber-500 mt-0.5 flex-shrink-0" />
        <div>
          <p className="text-sm font-semibold text-amber-800">Writing tips</p>
          <p className="text-xs text-amber-700 mt-0.5 leading-relaxed">
            A good ticket title is concise and action-oriented. Include steps to reproduce for bugs,
            and acceptance criteria for features. Use the AI Assistance panel to enhance your description.
          </p>
        </div>
      </div>

      {/* Form card */}
      <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-card">
        <TicketForm onSubmit={handleSubmit} />
      </div>
    </div>
  )
}
