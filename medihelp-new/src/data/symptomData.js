

export const symptomCategories = [
    { id: 'general', name: 'General Symptoms', icon: 'FaUserMd' },
    { id: 'cardio', name: 'Heart & Chest', icon: 'FaHeartbeat' },
    { id: 'digestive', name: 'Digestive System', icon: 'FaStethoscope' },
    { id: 'pain', name: 'Body Pain & Injuries', icon: 'FaBone' },
    { id: 'skin', name: 'Skin & Hair', icon: 'FaSpa' },
    { id: 'neuro', name: 'Head & Brain', icon: 'FaBrain' }
];

export const symptoms = {
    general: [
        { id: 'fever_high', name: 'High-grade Fever (>102°F)', severity: 'High' },
        { id: 'fever_low', name: 'Persistent Low-grade Fever', severity: 'Medium' },
        { id: 'fatigue', name: 'Extreme or Chronic Fatigue', severity: 'Medium' },
        { id: 'dizziness', name: 'Dizziness or Lightheadedness', severity: 'Medium' },
        { id: 'unexplained_weight_loss', name: 'Unexplained Weight Loss', severity: 'High' },
    ],
    cardio: [
        { id: 'chest_pain_sudden', name: 'Sudden, Crushing Chest Pain', severity: 'Urgent' },
        { id: 'shortness_breath', name: 'Severe Shortness of Breath', severity: 'Urgent' },
        { id: 'palpitations', name: 'Persistent Heart Palpitations', severity: 'Medium' },
        { id: 'ankle_swelling', name: 'Swelling in Ankles/Legs', severity: 'Medium' },
    ],
    digestive: [
        { id: 'stomach_ache_severe', name: 'Severe Abdominal Pain', severity: 'High' },
        { id: 'nausea_persistent', name: 'Persistent Nausea/Vomiting', severity: 'Medium' },
        { id: 'diarrhea_chronic', name: 'Chronic Diarrhea (> 1 week)', severity: 'Medium' },
        { id: 'blood_stool', name: 'Blood in Stool or Vomit', severity: 'Urgent' },
        { id: 'acid_reflux', name: 'Frequent Severe Acid Reflux', severity: 'Low' },
    ],
    pain: [
        { id: 'back_pain_chronic', name: 'Chronic Lower Back Pain', severity: 'Medium' },
        { id: 'joint_swelling', name: 'Joint Swelling and Stiffness', severity: 'Medium' },
        { id: 'neck_stiff', name: 'Stiff Neck with Fever', severity: 'Urgent' },
        { id: 'fracture', name: 'Possible Fracture/Acute Injury', severity: 'Urgent' },
    ],
    skin: [
        { id: 'rash_itchy', name: 'Widespread Itchy Rash', severity: 'Medium' },
        { id: 'hair_loss', name: 'Excessive Hair Loss', severity: 'Low' },
        { id: 'acne_severe', name: 'Severe, Persistent Acne', severity: 'Low' },
        { id: 'mole_change', name: 'New or Changing Mole', severity: 'High' },
    ],
    neuro: [
        { id: 'headache_sudden', name: 'Sudden, Worst Headache of Life', severity: 'Urgent' },
        { id: 'vision_loss', name: 'Sudden Vision or Hearing Loss', severity: 'Urgent' },
        { id: 'numbness', name: 'Sudden Numbness/Weakness (one side)', severity: 'Urgent' },
        { id: 'memory_loss', name: 'Significant Memory Loss', severity: 'High' },
    ]
};

export const triageRecommendations = [
    
    {
        symptoms: ['chest_pain_sudden', 'shortness_breath', 'numbness', 'headache_sudden', 'vision_loss'],
        recommendation: 'Seek emergency care immediately. These symptoms suggest a potentially life-threatening event (Heart Attack, Stroke, or severe infection).',
        action: 'Emergency',
        specialty: 'Cardiology',
    },
    
    // --- HIGH SEVERITY CONDITIONS ---
    {
        symptoms: ['unexplained_weight_loss', 'blood_stool'],
        recommendation: 'Consult a Gastroenterologist urgently for investigation.',
        action: 'Book Appointment',
        specialty: 'Gastroenterology', // Assuming we can add this specialty later
    },
    {
        symptoms: ['headache_sudden', 'fever_high', 'neck_stiff'],
        recommendation: 'Consult a Neurologist or seek urgent care for evaluation of possible Meningitis.',
        action: 'Book Appointment',
        specialty: 'Neurology',
    },
    
    // --- MEDIUM SEVERITY CONDITIONS ---
    {
        symptoms: ['fever_high', 'fatigue', 'dizziness'],
        recommendation: 'Consult a General Practitioner for blood tests and comprehensive diagnosis.',
        action: 'Book Appointment',
        specialty: 'General Practice',
    },
    {
        symptoms: ['back_pain_chronic', 'joint_swelling', 'fracture'],
        recommendation: 'Consult an Orthopedic specialist for pain management and skeletal assessment.',
        action: 'Book Appointment',
        specialty: 'Orthopedics',
    },
    {
        symptoms: ['diarrhea_chronic', 'stomach_ache_severe', 'nausea_persistent'],
        recommendation: 'Consult a Gastroenterologist or General Practitioner for digestive issues.',
        action: 'Book Appointment',
        specialty: 'General Practice',
    },
    {
        symptoms: ['rash_itchy', 'mole_change', 'acne_severe'],
        recommendation: 'Consult a Dermatologist for skin condition assessment.',
        action: 'Book Appointment',
        specialty: 'Dermatology',
    },
    
    // --- LOW/GENERAL SEVERITY (Default to GP) ---
    {
        symptoms: ['fatigue', 'acid_reflux', 'hair_loss', 'fever_low'],
        recommendation: 'Schedule a routine check-up with a General Practitioner.',
        action: 'Book Appointment',
        specialty: 'General Practice',
    }
];