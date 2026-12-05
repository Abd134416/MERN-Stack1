import { useState } from 'react'
import { useWorkoutsContext } from '../hooks/useWorkoutsContext'
import { readApiResponse, workoutsUrl } from '../api'

const WorkoutForm = () => {
  const { dispatch } = useWorkoutsContext()

  const [firstName, setFirstName] = useState('')
  const [lastName, setLastName] = useState('')
  const [phone, setPhone] = useState('')
  const [course, setCourse] = useState('')
  const [error, setError] = useState(null)
  const [emptyFields, setEmptyFields] = useState([])

  const handleSubmit = async (e) => {
    e.preventDefault()

    const workout = {firstName, lastName, phone, course}
    
    let response
    let json
    try {
      response = await fetch(workoutsUrl(), {
        method: 'POST',
        body: JSON.stringify(workout),
        headers: {
          'Content-Type': 'application/json'
        }
      })
      json = await readApiResponse(response)
    } catch (error) {
      setError(error.message)
      setEmptyFields([])
      return
    }

    if (!response.ok) {
      setError(json.error || `Request failed with status ${response.status}`)
      setEmptyFields(json.emptyFields || [])
    }
    if (response.ok) {
      setEmptyFields([])
      setError(null)
      setFirstName('')
      setLastName('')
      setPhone('')
      setCourse('')
      dispatch({type: 'CREATE_WORKOUT', payload: json})
    }

  }

  return (
    <form className="create" onSubmit={handleSubmit}> 
      <h3>Add a New student</h3>

      <label>First Name:</label>
      <input 
        type="text" 
        onChange={(e) => setFirstName(e.target.value)} 
        value={firstName}
        className={emptyFields.includes('firstName') ? 'error' : ''}
      />

      <label>Last Name:</label>
      <input 
        type="text" 
        onChange={(e) => setLastName(e.target.value)} 
        value={lastName}
        className={emptyFields.includes('lastName') ? 'error' : ''}
      />

      <label>Phone:</label>
      <input 
        type="text" 
        onChange={(e) => setPhone(e.target.value)} 
        value={phone}
        className={emptyFields.includes('phone') ? 'error' : ''}
      />

      <label>Course:</label>
      <input 
        type="string" 
        onChange={(e) => setCourse(e.target.value)} 
        value={course}
        className={emptyFields.includes('course') ? 'error' : ''}
      />

      

      <button>register</button>
      {error && <div className="error">{error}</div>}
    </form>
  )
}

export default WorkoutForm