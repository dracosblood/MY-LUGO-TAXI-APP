import React, { useState, useEffect, createContext, useContext } from 'react';
import './App.css'
import { MapPin, Car, User, Settings, Star, Phone, DollarSign, BarChart, CheckCircle, XCircle, Clock, Users, BookOpen, Bot, LogIn, Globe } from 'lucide-react';

// Language Context
const LanguageContext = createContext();

// Translations object
const translations = {
  english: {
    welcome: "Welcome to Lugo Taxis Services",
    selectRole: "Select your role or log in to continue:",
    iamClient: "I'm a Client",
    iamDriver: "I'm a Driver",
    login: "Log In",
    /*userIdSimulated: "Your User ID (simulated):",*/
    loadingApp: "Loading Lugo Taxi Services...",
    info: "Information",
    close: "Close",
    registerClient: "Client Registration",
    registerDriver: "Driver Registration",
    email: "Email",
    phone: "Phone Number",
    firstName: "First Name",
    lastName: "Last Name",
    password: "Password",
    confirmPassword: "Confirm Password",
    vehicleType: "Vehicle Type:",
    sedanPreselected: "Sedan (Preselected)",
    cancel: "Cancel",
    register: "Register",
    loggedInAsAdmin: "Logged in as Administrator.",
    loggedInAsClient: "Logged in as Client (demo).",
    enterEmailPass: "Please enter your email and password.",
    completeAllFields: "Please complete all fields.",
    passwordsMismatch: "Passwords do not match.",
    registrationSuccess: "Registration successful as %ROLE% for %EMAIL%.",
    loginSuccess: "Login successful as %ROLE%.",
    clientPanel: "Client Panel",
    driverPanel: "Driver Panel",
    adminPanel: "Administrator Panel",
    logout: "Log Out",
    requestRide: "Request a Ride",
    nearbyDrivers: "Nearby Drivers",
    liveMap: "Live Map",
    myHistory: "My History",
    enterDestination: "Where are you going?",
    requestTaxiNow: "Request Taxi Now",
    rideSent: "Ride request sent! Searching for nearby drivers...",
    requestSentSuccess: "Ride request sent! A driver will contact you soon.",
    generatingTripInfo: "Generating trip information...",
    noTripInfo: "Could not generate trip information.",
    errorGettingTripInfo: "Error getting trip information.",
    simulatedNearbyDrivers: "Nearby Drivers (Simulated)",
    nearbyDriversList: "Here you would see a list of available taxi drivers near you.",
    call: "Call",
    myTripHistory: "My Trip History & Ratings",
    noTripsYet: "No trips in your history yet.",
    rating: "Rating:",
    rate: "Rate:",
    submitRating: "Submit Rating",
    selectRating: "Please select a rating.",
    ratedSuccessfully: "You have rated %DRIVER_NAME% with %STARS% stars.",
    directContact: "Direct Contact:",
    myProfile: "My Profile",
    requests: "Requests",
    subscription: "Subscription",
    aiAssistant: "AI Assistant",
    newRequest: "New Request!",
    origin: "Origin:",
    destination: "Destination:",
    client: "Client:",
    accept: "Accept",
    decline: "Decline",
    subscriptionInactive: "Subscription Inactive.",
    activateSubscription: "Activate your subscription to receive rides.",
    noPendingRequests: "No pending ride requests.",
    awaitNewRequests: "Await new requests.",
    rideAccepted: "Ride accepted! Head to the pickup point.",
    rideDeclined: "Ride request declined.",
    myDriverProfile: "My Driver Profile",
    vehicle: "Vehicle:",
    subscriptionStatus: "Subscription Status:",
    monthlyCost: "Monthly Cost:",
    currentStatus: "Current Status:",
    active: "Active",
    inactive: "Inactive",
    sendRef: "To activate your subscription, make a payment of 5000 MMG and send the transaction reference to the administrator.",
    transactionRef: "Transaction Reference",
    sendPaymentRef: "Send Payment Reference",
    refSent: "Reference sent. The administrator will verify your payment (demo: not saved).",
    subscriptionActive: "Your subscription is active. Keep driving!",
    aiAssistantResponses: "AI Assistant for Responses",
    enterCustomerQuery: "Enter a customer query and get a professional AI-generated response.",
    typeCustomerQuery: "Type the customer's query here...",
    generateResponse: "Generate Response",
    generatingResponse: "Generating response...",
    suggestedResponse: "Suggested Response:",
    enterQuery: "Please enter the customer's query.",
    couldNotGenerateResponse: "Could not generate a response.",
    errorGeneratingResponse: "Error generating response.",
    lastMonthStats: "Last Month Statistics",
    registeredUsers: "Registered Users:",
    tripsCompleted: "Trips Completed:",
    activeSubscriptions: "Active Subscriptions:",
    subscriptionVerification: "Subscription Verification",
    transactionRefShort: "Trans. Ref:",
    date: "Date:",
    activate: "Activate",
    noPendingSubscriptions: "No pending subscriptions for verification.",
    subscriptionActivated: "Subscription of %DRIVER_NAME% activated successfully (demo: not persistent).",
    /*noteSimulation: "Note: This is a frontend-only demo. Data is not permanently saved, and backend functionalities (Firebase Authentication, Firestore, LLMs) are simulated."*/
  },
  spanish: {
    welcome: "Bienvenido a Lugo Taxis Services",
    selectRole: "Selecciona tu rol o inicia sesión para continuar:",
    iamClient: "Soy Cliente",
    iamDriver: "Soy Transportista",
    login: "Iniciar Sesión",
    /*userIdSimulated: "Tu ID de Usuario (simulado):",*/
    loadingApp: "Cargando Lugo Taxi Services...",
    info: "Información",
    close: "Cerrar",
    registerClient: "Registro de Cliente",
    registerDriver: "Registro de Transportista",
    email: "Correo Electrónico",
    phone: "Número de Teléfono",
    firstName: "Nombre",
    lastName: "Apellido",
    password: "Contraseña",
    confirmPassword: "Confirmar Contraseña",
    vehicleType: "Tipo de Vehículo:",
    sedanPreselected: "Sedán (Preseleccionado)",
    cancel: "Cancelar",
    register: "Registrarse",
    loggedInAsAdmin: "Inicio de sesión como Administrador exitoso.",
    loggedInAsClient: "Inicio de sesión como Cliente (demo) exitoso.",
    enterEmailPass: "Por favor, ingresa tu correo y contraseña.",
    completeAllFields: "Por favor, completa todos los campos.",
    passwordsMismatch: "Las contraseñas no coinciden.",
    registrationSuccess: "Registro exitoso como %ROLE% para %EMAIL%.",
    loginSuccess: "Inicio de sesión exitoso como %ROLE%.",
    clientPanel: "Panel de Cliente",
    driverPanel: "Panel de Transportista",
    adminPanel: "Panel de Administrador",
    logout: "Cerrar Sesión",
    requestRide: "Solicitar Viaje",
    nearbyDrivers: "Taxistas Cercanos",
    liveMap: "Mapa en Vivo",
    myHistory: "Mi Historial",
    enterDestination: "¿A dónde vas?",
    requestTaxiNow: "Solicitar Taxi Ahora",
    rideSent: "Solicitud de viaje enviada. Buscando transportistas cercanos...",
    requestSentSuccess: "¡Solicitud enviada! Un transportista te contactará pronto.",
    generatingTripInfo: "Generando información de viaje...",
    noTripInfo: "No se pudo generar información del viaje.",
    errorGettingTripInfo: "Error al obtener información del viaje.",
    simulatedNearbyDrivers: "Taxistas Cercanos (Simulado)",
    nearbyDriversList: "Aquí verías una lista de taxistas disponibles cerca de ti.",
    call: "Llamar",
    myTripHistory: "Mi Historial de Viajes y Calificaciones",
    noTripsYet: "No hay viajes en tu historial aún.",
    rating: "Calificación:",
    rate: "Calificar:",
    submitRating: "Enviar Calificación",
    selectRating: "Por favor, selecciona una calificación.",
    ratedSuccessfully: "Has calificado a %DRIVER_NAME% con %STARS% estrellas.",
    directContact: "Contacto Directo:",
    myProfile: "Mi Perfil",
    requests: "Solicitudes",
    subscription: "Suscripción",
    aiAssistant: "Asistente AI",
    newRequest: "¡NUEVA SOLICITUD!",
    origin: "Origen:",
    destination: "Destino:",
    client: "Cliente:",
    accept: "Aceptar",
    decline: "Rechazar",
    subscriptionInactive: "Suscripción Inactiva.",
    activateSubscription: "Activa tu suscripción para recibir viajes.",
    noPendingRequests: "No hay solicitudes de viaje pendientes.",
    awaitNewRequests: "Espera nuevas solicitudes.",
    rideAccepted: "¡Viaje aceptado! Dirígete al punto de recogida.",
    rideDeclined: "Solicitud de viaje rechazada.",
    myDriverProfile: "Mi Perfil de Transportista",
    vehicle: "Vehículo:",
    subscriptionStatus: "Estado Suscripción:",
    monthlyCost: "Costo Mensual:",
    currentStatus: "Estado Actual:",
    active: "Activa",
    inactive: "Inactiva",
    sendRef: "Para activar tu suscripción, realiza un pago de 5000 MMG y envía la referencia de transacción al administrador.",
    transactionRef: "Referencia de Transacción",
    sendPaymentRef: "Enviar Referencia de Pago",
    refSent: "Referencia enviada. El administrador verificará tu pago (demo: no se guarda).",
    subscriptionActive: "Tu suscripción está activa. ¡Sigue conduciendo!",
    aiAssistantResponses: "Asistente AI para Respuestas",
    enterCustomerQuery: "Ingresa la consulta de un cliente y obtén una respuesta profesional generada por IA.",
    typeCustomerQuery: "Escribe la consulta del cliente aquí...",
    generateResponse: "Generar Respuesta",
    generatingResponse: "Generando respuesta...",
    suggestedResponse: "Respuesta Sugerida:",
    enterQuery: "Por favor, ingresa la consulta del cliente.",
    couldNotGenerateResponse: "No se pudo generar una respuesta.",
    errorGeneratingResponse: "Error al generar la respuesta.",
    lastMonthStats: "Estadísticas del Último Mes",
    registeredUsers: "Usuarios Registrados:",
    tripsCompleted: "Viajes Realizados:",
    activeSubscriptions: "Suscripciones Activas:",
    subscriptionVerification: "Verificación de Suscripciones",
    transactionRefShort: "Ref. Trans:",
    date: "Fecha:",
    activate: "Activar",
    noPendingSubscriptions: "No hay suscripciones pendientes de verificación.",
    subscriptionActivated: "Suscripción de %DRIVER_NAME% activada exitosamente (demo: no persistente).",
    /*noteSimulation: "Nota: Esta es una **demo frontend-only**. Los datos no se guardan permanentemente y las funcionalidades de backend (Firebase Authentication, Firestore, LLMs) están simuladas."*/
  }
};


// Main App Component
function App() {
  const [role, setRole] = useState(null); // 'client', 'driver', 'admin'
  const [isAuthReady, setIsAuthReady] = useState(false); // Simulate Firebase auth readiness
  const [userId, setUserId] = useState(null); // Simulate userId for the demo
  const [language, setLanguage] = useState('english'); // Default language is English

  // Simulate Firebase initialization and authentication
  useEffect(() => {
    // For this demo, we just set a mock user ID and readiness immediately.
    // In a real app, this would involve Firebase SDK initialization and auth state listeners.
    setUserId('demo-user-id-' + Math.random().toString(36).substring(2, 9));
    setIsAuthReady(true);
  }, []);

  // Loading state while simulating auth
  if (!isAuthReady) {
    return (
      <div className="loading-screen">
        <div className="loading-text">{translations[language].loadingApp}</div>
      </div>
    );
  }

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t: translations[language] }}>
      <div className="app-container">
        {role === null ? (
          <RoleSelection setRole={setRole} userId={userId} />
        ) : (
          <MainAppContent role={role} setRole={setRole} userId={userId} />
        )}
      </div>
    </LanguageContext.Provider>
  );
}

// Component for Role Selection and Modals
function RoleSelection({ setRole, userId }) {
  const { language, setLanguage, t } = useContext(LanguageContext);

  const [showClientRegisterModal, setShowClientRegisterModal] = useState(false);
  const [showDriverRegisterModal, setShowDriverRegisterModal] = useState(false);
  const [showLoginModal, setShowLoginModal] = useState(false);

  const [showInfoModal, setShowInfoModal] = useState(false);
  const [modalMessage, setModalMessage] = useState('');

  const handleShowInfoModal = (message) => {
    setModalMessage(message);
    setShowInfoModal(true);
  };

  const handleCloseInfoModal = () => {
    setShowInfoModal(false);
    setModalMessage('');
  };

  const handleRegisterSuccess = (newRole) => {
    setShowClientRegisterModal(false);
    setShowDriverRegisterModal(false);
    setRole(newRole); // Set the role to transition to the main app content
  };

  const handleLoginSuccess = (loggedInRole) => {
    setShowLoginModal(false);
    setRole(loggedInRole); // Set the role to transition to the main app content
  };

  const toggleLanguage = () => {
    setLanguage(prevLang => (prevLang === 'english' ? 'spanish' : 'english'));
  };

  return (
    <div className="role-selection-card">
      <div className="language-switcher">
        <button onClick={toggleLanguage} className="language-btn">
          <Globe size={16} /> {language === 'english' ? 'ES' : 'EN'}
        </button>
      </div>
      <h1 className="main-title">{t.welcome}</h1>
      <p className="subtitle">{t.selectRole}</p>
      <div className="button-group">
        <button
          onClick={() => setShowClientRegisterModal(true)}
          className="btn btn-blue"
        >
          <User size={20} className="icon-left" />
          <span>{t.iamClient}</span>
        </button>
        <button
          onClick={() => setShowDriverRegisterModal(true)}
          className="btn btn-green"
        >
          <Car size={20} className="icon-left" />
          <span>{t.iamDriver}</span>
        </button>
        <button
          onClick={() => setShowLoginModal(true)}
          className="btn btn-purple"
        >
          <LogIn size={20} className="icon-left" />
          <span>{t.login}</span>
        </button>
      </div>
      <p className="user-id-text">
        {t.userIdSimulated} <span className="user-id-value">{userId}</span>
      </p>

      {/* Client Registration Modal */}
      {showClientRegisterModal && (
        <RegistrationModal
          onClose={() => setShowClientRegisterModal(false)}
          onRegisterSuccess={handleRegisterSuccess}
          isDriverRegistration={false}
          showInfoModal={handleShowInfoModal}
        />
      )}

      {/* Driver Registration Modal */}
      {showDriverRegisterModal && (
        <RegistrationModal
          onClose={() => setShowDriverRegisterModal(false)}
          onRegisterSuccess={handleRegisterSuccess}
          isDriverRegistration={true}
          showInfoModal={handleShowInfoModal}
        />
      )}

      {/* Login Modal */}
      {showLoginModal && (
        <LoginModal
          onClose={() => setShowLoginModal(false)}
          onLoginSuccess={handleLoginSuccess}
          showInfoModal={handleShowInfoModal}
        />
      )}

      {/* Info Modal (for RoleSelection specific messages) */}
      {showInfoModal && (
        <div className="modal-overlay">
          <div className="modal-content info-modal">
            <h3 className="modal-title">{t.info}</h3>
            <p className="modal-message">{modalMessage}</p>
            <button
              onClick={handleCloseInfoModal}
              className="btn btn-info-modal-close"
            >
              {t.close}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

// Registration Modal Component
function RegistrationModal({ onClose, onRegisterSuccess, isDriverRegistration, showInfoModal }) {
  const { t } = useContext(LanguageContext);

  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const handleRegister = () => {
    if (!email || !phone || !firstName || !lastName || !password || !confirmPassword) {
      showInfoModal(t.completeAllFields);
      return;
    }
    if (password !== confirmPassword) {
      showInfoModal(t.passwordsMismatch);
      return;
    }

    // --- DEMO SIMULATION: No actual Firebase Auth or DB calls ---
    console.log('Simulando registro:', { email, phone, firstName, lastName, password, role: isDriverRegistration ? 'driver' : 'client' });
    const roleText = isDriverRegistration ? (t.english === t.spanish ? 'Transportista' : 'Driver') : (t.english === t.spanish ? 'Cliente' : 'Client');
    showInfoModal(t.registrationSuccess.replace('%ROLE%', roleText).replace('%EMAIL%', email));
    onRegisterSuccess(isDriverRegistration ? 'driver' : 'client');
    // --- END DEMO SIMULATION ---
  };

  return (
    <div className="modal-overlay">
      <div className="modal-content registration-modal">
        <h3 className="modal-title">
          {isDriverRegistration ? t.registerDriver : t.registerClient}
        </h3>
        <div className="form-group">
          <input
            type="email"
            placeholder={t.email}
            className="input-field"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <input
            type="tel"
            placeholder={t.phone}
            className="input-field"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
          />
          <input
            type="text"
            placeholder={t.firstName}
            className="input-field"
            value={firstName}
            onChange={(e) => setFirstName(e.target.value)}
          />
          <input
            type="text"
            placeholder={t.lastName}
            className="input-field"
            value={lastName}
            onChange={(e) => setLastName(e.target.value)}
          />
          <input
            type="password"
            placeholder={t.password}
            className="input-field"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <input
            type="password"
            placeholder={t.confirmPassword}
            className="input-field"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
          />
          {isDriverRegistration && (
            <div className="vehicle-type-display">
              <Car size={20} className="icon-left icon-gray" />
              <span className="font-semibold">{t.vehicleType}</span>
              <span className="vehicle-type-value">{t.sedanPreselected}</span>
            </div>
          )}
        </div>
        <div className="modal-actions">
          <button
            onClick={onClose}
            className="btn btn-secondary"
          >
            {t.cancel}
          </button>
          <button
            onClick={handleRegister}
            className="btn btn-primary"
          >
            {t.register}
          </button>
        </div>
      </div>
    </div>
  );
}

// Login Modal Component
function LoginModal({ onClose, onLoginSuccess, showInfoModal }) {
  const { t } = useContext(LanguageContext);

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = () => {
    if (!email || !password) {
      showInfoModal(t.enterEmailPass);
      return;
    }

    // --- DEMO SIMULATION: Hardcoded Admin User ---
    if (email === 'taxisserviceslugo@gmail.com' && password === '123456789') {
      showInfoModal(t.loggedInAsAdmin);
      onLoginSuccess('admin');
    } else {
      showInfoModal(t.loggedInAsClient);
      onLoginSuccess('client'); // Simulate client login for any other credentials
    }
    // --- END DEMO SIMULATION ---
  };

  return (
    <div className="modal-overlay">
      <div className="modal-content login-modal">
        <h3 className="modal-title">{t.login}</h3>
        <div className="form-group">
          <input
            type="email"
            placeholder={t.email}
            className="input-field"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <input
            type="password"
            placeholder={t.password}
            className="input-field"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>
        <div className="modal-actions">
          <button
            onClick={onClose}
            className="btn btn-secondary"
          >
            {t.cancel}
          </button>
          <button
            onClick={handleLogin}
            className="btn btn-purple-login"
          >
            {t.login}
          </button>
        </div>
      </div>
    </div>
  );
}

// Main App Content based on Role
function MainAppContent({ role, setRole, userId }) {
  const { t } = useContext(LanguageContext);

  const [activeTab, setActiveTab] = useState('home'); // For client/driver
  const [showModal, setShowModal] = useState(false);
  const [modalMessage, setModalMessage] = useState('');

  const showInfoModal = (message) => {
    setModalMessage(message);
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setModalMessage('');
  };

  return (
    <div className="main-app-content-card">
      <div className="header-bar">
        <h2 className="panel-title">
          {role === 'client' && t.clientPanel}
          {role === 'driver' && t.driverPanel}
          {role === 'admin' && t.adminPanel}
        </h2>
        <button
          onClick={() => setRole(null)}
          className="btn btn-logout"
        >
          {t.logout}
        </button>
      </div>

      {role === 'client' && <ClientPanel activeTab={activeTab} setActiveTab={setActiveTab} showInfoModal={showInfoModal} />}
      {role === 'driver' && <DriverPanel activeTab={activeTab} setActiveTab={setActiveTab} showInfoModal={showInfoModal} />}
      {role === 'admin' && <AdminPanel showInfoModal={showInfoModal} />}

      {/* Info Modal */}
      {showModal && (
        <div className="modal-overlay">
          <div className="modal-content info-modal">
            <h3 className="modal-title">{t.info}</h3>
            <p className="modal-message">{modalMessage}</p>
            <button
              onClick={closeModal}
              className="btn btn-info-modal-close"
            >
              {t.close}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

// Client Panel Component
function ClientPanel({ activeTab, setActiveTab, showInfoModal }) {
  const { t } = useContext(LanguageContext);

  const [rideRequested, setRideRequested] = useState(false);
  const [rating, setRating] = useState(0);
  const [selectedDriver, setSelectedDriver] = useState(null);
  const [llmTripInfo, setLlmTripInfo] = useState('');
  const [llmLoading, setLlmLoading] = useState(false);

  const nearbyDrivers = [
    { id: 'd1', name: 'Carlos Pérez', distance: '2.5 km', rating: 4.8, phone: '+584123456789' },
    { id: 'd2', name: 'Ana Rodríguez', distance: '3.1 km', rating: 4.5, phone: '+584149876543' },
    { id: 'd3', name: 'Luis Gómez', distance: '1.2 km', rating: 4.9, phone: '+584261234567' },
  ];

  const frequentlyUsedDrivers = [
    { id: 'f1', name: 'María López', lastRide: 'Hace 2 days', rating: 4.7, phone: '+584167890123' },
    { id: 'f2', name: 'Juan Díaz', lastRide: '1 week ago', rating: 4.6, phone: '+584121122334' },
  ];

  const handleRequestRide = async () => {
    setRideRequested(true);
    setLlmLoading(true);
    showInfoModal(t.rideSent);

    // --- DEMO SIMULATION: Simulate LLM response after a delay ---
    setTimeout(() => {
      const messages = [
        t.english === t.spanish ? 'Tu taxi está en camino y llegará en 7-10 minutos. ¡Buen viaje!' : 'Your taxi is on its way and will arrive in 7-10 minutes. Have a good trip!',
        t.english === t.spanish ? '¡Genial! Tu transportista está cerca y te recogerá en unos 12 minutos. ¡Disfruta!' : 'Great! Your driver is nearby and will pick you up in about 12 minutes. Enjoy!',
        t.english === t.spanish ? 'Recibimos tu solicitud. El taxi estará contigo en aproximadamente 8-15 minutos. ¡Gracias por usar Lugo Taxi Services!' : 'We received your request. The taxi will be with you in approximately 8-15 minutes. Thanks for using Lugo Taxi Services!'
      ];
      setLlmTripInfo(messages[Math.floor(Math.random() * messages.length)]);
      setLlmLoading(false);
    }, 2000); // Simulate 2-second API call
    // --- END DEMO SIMULATION ---
  };

  const handleRateDriver = (driverName) => {
    if (rating > 0) {
      showInfoModal(t.ratedSuccessfully.replace('%DRIVER_NAME%', driverName).replace('%STARS%', rating));
      // Simulate backend call to submit rating
      setRating(0); // Reset rating
      setSelectedDriver(null);
    } else {
      showInfoModal(t.selectRating);
    }
  };

  return (
    <div className="panel-container">
      <div className="tab-buttons">
        <button
          onClick={() => setActiveTab('home')}
          className={`tab-btn ${activeTab === 'home' ? 'active' : ''}`}
        >
          <MapPin size={16} className="icon-left" /> {t.requestRide}
        </button>
        <button
          onClick={() => setActiveTab('nearby')}
          className={`tab-btn ${activeTab === 'nearby' ? 'active' : ''}`}
        >
          <Car size={16} className="icon-left" /> {t.nearbyDrivers}
        </button>
        <button
          onClick={() => setActiveTab('live-map')}
          className={`tab-btn ${activeTab === 'live-map' ? 'active' : ''}`}
        >
          <MapPin size={16} className="icon-left" /> {t.liveMap}
        </button>
        <button
          onClick={() => setActiveTab('history')}
          className={`tab-btn ${activeTab === 'history' ? 'active' : ''}`}
        >
          <BookOpen size={16} className="icon-left" /> {t.myHistory}
        </button>
      </div>

      {activeTab === 'home' && (
        <div className="panel-content panel-blue">
          <h3 className="content-title">{t.requestRide}</h3>
          {!rideRequested ? (
            <>
              <p className="content-text">{t.enterDestination}</p>
              <input
                type="text"
                placeholder={t.enterDestination}
                className="input-field full-width"
              />
              <button
                onClick={handleRequestRide}
                className="btn btn-blue full-width icon-btn"
              >
                <Car size={20} className="icon-left" />
                <span>{t.requestTaxiNow}</span>
              </button>
            </>
          ) : (
            <div className="status-message success-message">
              <CheckCircle size={48} className="success-icon" />
              <span>{t.requestSentSuccess}</span>
              <p className="small-text">{t.english === t.spanish ? 'Un transportista te contactará pronto.' : 'A driver will contact you soon.'}</p>
              {llmLoading ? (
                <p className="llm-loading-text">
                  <Bot size={20} className="loading-icon" />
                  <span>{t.generatingTripInfo}</span>
                </p>
              ) : (
                llmTripInfo && (
                  <p className="llm-info-box">
                    <Bot size={20} className="icon-left" />
                    <span>✨ {llmTripInfo}</span>
                  </p>
                )
              )}
            </div>
          )}
        </div>
      )}

      {activeTab === 'nearby' && (
        <div className="panel-content panel-green">
          <h3 className="content-title">{t.simulatedNearbyDrivers}</h3>
          <p className="content-text">{t.nearbyDriversList}</p>
          <div className="driver-list">
            {nearbyDrivers.map((driver) => (
              <div key={driver.id} className="driver-item">
                <div>
                  <p className="driver-name">{driver.name}</p>
                  <p className="driver-detail-text">
                    <MapPin size={14} className="icon-left icon-red" /> {driver.distance}
                  </p>
                  <div className="driver-rating">
                    <Star size={14} className="icon-star" /> {driver.rating}
                  </div>
                </div>
                <a href={`tel:${driver.phone}`} className="btn btn-call">
                  <Phone size={16} className="icon-left" />
                  <span>{t.call}</span>
                </a>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'live-map' && (
        <div className="panel-content panel-blue full-width">
          <h3 className="content-title">{t.liveMap}</h3>
          <p className="content-text">{t.english === t.spanish ? 'Aquí se integraría el mapa de Google Maps para mostrar tu ubicación y la de los taxistas.' : 'Here, the Google Maps map would be integrated to show your location and that of the taxi drivers.'}</p>
          <div className="map-placeholder">
            <p className="map-placeholder-text">
              [Espacio para el mapa de Google Maps]<br/>
              <span className="small-text">{t.english === t.spanish ? 'Se requiere la API de Google Maps y una configuración real.' : 'Google Maps API and a real configuration are required.'}</span>
            </p>
          </div>
          <p className="small-text info-text">
            {t.english === t.spanish ? 'En una aplicación real, este mapa mostraría la ubicación en tiempo real de los transportistas cercanos y tu propia ubicación. La información de ubicación se enviaría y recibiría a través de tu backend (Next.js) usando WebSockets.' : 'In a real application, this map would show the real-time location of nearby drivers and your own location. Location information would be sent and received through your backend (Next.js) using WebSockets.'}
          </p>
        </div>
      )}

      {activeTab === 'history' && (
        <div className="panel-content panel-purple">
          <h3 className="content-title">{t.myTripHistory}</h3>
          <p className="content-text">{t.english === t.spanish ? 'Aquí verías tus viajes anteriores y podrías calificar.' : 'Here you would see your past trips and could rate them.'}</p>
          <div className="history-list">
            {frequentlyUsedDrivers.map((driver) => (
              <div key={driver.id} className="history-item">
                <div className="history-item-header">
                  <p className="driver-name">{driver.name}</p>
                  <p className="driver-detail-text">
                    <Clock size={14} className="icon-left" /> {driver.lastRide}
                  </p>
                </div>
                <div className="driver-rating margin-bottom">
                  <Star size={16} className="icon-star" /> {t.rating} {driver.rating}
                </div>
                <div className="rating-controls">
                  <span className="rating-label">{t.rate}</span>
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star
                      key={star}
                      size={20}
                      className={`star-icon ${star <= rating ? 'filled' : ''}`}
                      onClick={() => {
                        setRating(star);
                        setSelectedDriver(driver);
                      }}
                    />
                  ))}
                  {selectedDriver?.id === driver.id && rating > 0 && (
                    <button
                      onClick={() => handleRateDriver(driver.name)}
                      className="btn btn-submit-rating"
                    >
                      {t.submitRating}
                    </button>
                  )}
                </div>
                <a href={`tel:${driver.phone}`} className="contact-link">
                  <Phone size={14} className="icon-left" />
                  <span>{t.directContact} {driver.phone}</span>
                </a>
              </div>
            ))}
            {frequentlyUsedDrivers.length === 0 && (
              <p className="no-data-message">{t.noTripsYet}</p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

// Driver Panel Component
function DriverPanel({ activeTab, setActiveTab, showInfoModal }) {
  const { t } = useContext(LanguageContext);

  const [isSubscribed, setIsSubscribed] = useState(false); // Simulate subscription status
  const [hasNewRequest, setHasNewRequest] = useState(false);
  const [profile] = useState({
    name: 'Juan Pérez',
    car: 'Toyota Corolla (ABC-123)',
    phone: '+584120001122',
    rating: 4.7,
    subscriptionStatus: isSubscribed ? t.active : t.inactive,
  });
  const [customerQuery, setCustomerQuery] = useState('');
  const [llmResponse, setLlmResponse] = useState('');
  const [llmLoading, setLlmLoading] = useState(false);

  useEffect(() => {
    // --- DEMO SIMULATION: Random subscription status ---
    const randomSubscription = Math.random() > 0.5;
    setIsSubscribed(randomSubscription);

    // Simulate receiving new ride requests if subscribed
    const interval = setInterval(() => {
      if (randomSubscription && Math.random() > 0.7) { // 30% chance of new request if subscribed
        setHasNewRequest(true);
        showInfoModal(t.english === t.spanish ? '¡Nueva solicitud de viaje! Revisa la pestaña "Solicitudes".' : 'New ride request! Check the "Requests" tab.');
      }
    }, 15000); // Check every 15 seconds

    return () => clearInterval(interval);
    // --- END DEMO SIMULATION ---
  }, [showInfoModal, t]); // Added t to dependency array

  const handleAcceptRequest = () => {
    setHasNewRequest(false);
    showInfoModal(t.rideAccepted);
  };

  const handleDeclineRequest = () => {
    setHasNewRequest(false);
    showInfoModal(t.rideDeclined);
  };

  const handleGenerateResponse = async () => {
    if (!customerQuery.trim()) {
      showInfoModal(t.enterQuery);
      return;
    }

    setLlmLoading(true);
    setLlmResponse(''); // Clear previous response

    // --- DEMO SIMULATION: Simulate LLM response after a delay ---
    setTimeout(() => {
      const demoResponsesEN = [
        `Hello, ${profile.name}. Understood, I'm on my way to pick you up. I'll be there as soon as possible.`,
        `Good morning, ${profile.name}. Thank you for your patience, I'm just a few minutes from your location.`,
        `Of course! I'll be with you shortly. If you have any questions, don't hesitate to ask.`,
        `Hello. The estimated route is 15 minutes, but it may vary due to traffic. I will keep you informed.`
      ];
      const demoResponsesES = [
        `Hola, ${profile.name}. Entendido, estoy en camino para recogerte. Llegaré lo antes posible.`,
        `Buenos días, ${profile.name}. Gracias por tu paciencia, estoy a solo unos minutos de tu ubicación.`,
        `¡Claro! En breve estaré contigo. Si tienes alguna pregunta, no dudes en consultarme.`,
        `Hola. La ruta estimada es de 15 minutos, pero puede variar por el tráfico. Te mantendré informado.`
      ];
      setLlmResponse(t.english === t.spanish ? demoResponsesES[Math.floor(Math.random() * demoResponsesES.length)] : demoResponsesEN[Math.floor(Math.random() * demoResponsesEN.length)]);
      setLlmLoading(false);
    }, 2500); // Simulate 2.5-second API call
    // --- END DEMO SIMULATION ---
  };


  return (
    <div className="panel-container">
      <div className="tab-buttons">
        <button
          onClick={() => setActiveTab('profile')}
          className={`tab-btn ${activeTab === 'profile' ? 'active' : ''}`}
        >
          <User size={16} className="icon-left" /> {t.myProfile}
        </button>
        <button
          onClick={() => setActiveTab('requests')}
          className={`tab-btn ${activeTab === 'requests' ? 'active' : ''} ${hasNewRequest ? 'has-notification' : ''}`}
        >
          <MapPin size={16} className="icon-left" /> {t.requests}
          {hasNewRequest && (
            <span className="notification-badge">
              !
            </span>
          )}
        </button>
        <button
          onClick={() => setActiveTab('subscription')}
          className={`tab-btn ${activeTab === 'subscription' ? 'active' : ''}`}
        >
          <DollarSign size={16} className="icon-left" /> {t.subscription}
        </button>
        <button
          onClick={() => setActiveTab('ai-assistant')}
          className={`tab-btn ${activeTab === 'ai-assistant' ? 'active' : ''}`}
        >
          <Bot size={16} className="icon-left" /> {t.aiAssistant} ✨
        </button>
      </div>

      {activeTab === 'profile' && (
        <div className="panel-content panel-blue text-center">
          <h3 className="content-title">{t.myDriverProfile}</h3>
          <div className="profile-details-card">
            <p className="profile-detail-row"><User size={20} className="icon-left icon-indigo" /> {t.firstName}: {profile.name}</p>
            <p className="profile-detail-row"><Car size={20} className="icon-left icon-indigo" /> {t.vehicle}: {profile.car}</p>
            <p className="profile-detail-row"><Phone size={20} className="icon-left icon-indigo" /> {t.phone}: <a href={`tel:${profile.phone}`} className="link-text">{profile.phone}</a></p>
            <p className="profile-detail-row"><Star size={20} className="icon-left icon-star" /> {t.rating} {profile.rating}</p>
            <p className="profile-detail-row">
              <DollarSign size={20} className="icon-left icon-green" /> {t.subscriptionStatus}
              <span className={`subscription-status-badge ${isSubscribed ? 'active' : 'inactive'}`}>
                {profile.subscriptionStatus}
              </span>
            </p>
          </div>
        </div>
      )}

      {activeTab === 'requests' && (
        <div className="panel-content panel-green text-center">
          <h3 className="content-title">{t.requests}</h3>
          {!isSubscribed ? (
            <div className="status-message error-message">
              <XCircle size={48} className="error-icon" />
              <span>{t.subscriptionInactive}</span>
              <p className="small-text">{t.activateSubscription}</p>
            </div>
          ) : (
            <>
              {hasNewRequest ? (
                <div className="request-card animate-pulse-demo">
                  <p className="request-alert-title">{t.newRequest}</p>
                  <p className="request-detail">{t.origin} Calle Falsa 123, {t.destination} Av. Siempre Viva 742</p>
                  <p className="request-detail-small">{t.client} Cliente Ejemplo (simulated)</p>
                  <div className="action-buttons">
                    <button
                      onClick={handleAcceptRequest}
                      className="btn btn-accept icon-btn"
                    >
                      <CheckCircle size={20} className="icon-left" />
                      <span>{t.accept}</span>
                    </button>
                    <button
                      onClick={handleDeclineRequest}
                      className="btn btn-decline icon-btn"
                    >
                      <XCircle size={20} className="icon-left" />
                      <span>{t.decline}</span>
                    </button>
                  </div>
                </div>
              ) : (
                <div className="status-message">
                  <Clock size={48} className="status-icon-gray" />
                  <span>{t.noPendingRequests}</span>
                  <p className="small-text">{t.awaitNewRequests}</p>
                </div>
              )}
            </>
          )}
        </div>
      )}

      {activeTab === 'subscription' && (
        <div className="panel-content panel-purple text-center">
          <h3 className="content-title">{t.subscription}</h3>
          <div className="subscription-card">
            <p className="subscription-detail-row"><DollarSign size={20} className="icon-left icon-green" /> {t.monthlyCost} 5000 MMG</p>
            <p className="subscription-detail-row">
              <CheckCircle size={20} className={`icon-left ${isSubscribed ? 'icon-green' : 'icon-red'}`} /> {t.currentStatus}
              <span className={`subscription-status-badge ${isSubscribed ? 'active' : 'inactive'}`}>
                {profile.subscriptionStatus}
              </span>
            </p>
            {!isSubscribed && (
              <>
                <p className="content-text margin-bottom">{t.sendRef}</p>
                <input
                  type="text"
                  placeholder={t.transactionRef}
                  className="input-field full-width"
                />
                <button
                  onClick={() => showInfoModal(t.refSent)}
                  className="btn btn-purple-submit full-width icon-btn"
                >
                  <CheckCircle size={20} className="icon-left" />
                  <span>{t.sendPaymentRef}</span>
                </button>
              </>
            )}
            {isSubscribed && (
              <p className="content-text text-center">{t.subscriptionActive}</p>
            )}
          </div>
        </div>
      )}

      {activeTab === 'ai-assistant' && (
        <div className="panel-content panel-yellow text-center">
          <h3 className="content-title ai-assistant-title">
            <Bot size={24} className="icon-left" /> {t.aiAssistant} ✨
          </h3>
          <p className="content-text margin-bottom">{t.enterCustomerQuery}</p>
          <textarea
            className="textarea-field full-width"
            rows="4"
            placeholder={t.typeCustomerQuery}
            value={customerQuery}
            onChange={(e) => setCustomerQuery(e.target.value)}
          ></textarea>
          <button
            onClick={handleGenerateResponse}
            disabled={llmLoading}
            className={`btn btn-yellow full-width icon-btn ${llmLoading ? 'disabled-btn' : ''}`}
          >
            {llmLoading ? (
              <>
                <Bot size={20} className="loading-icon" />
                <span>{t.generatingResponse}</span>
              </>
            ) : (
              <>
                <Bot size={20} className="icon-left" />
                <span>{t.generateResponse} ✨</span>
              </>
            )}
          </button>
          {llmResponse && (
            <div className="ai-response-box">
              <h4 className="ai-response-title">{t.suggestedResponse}</h4>
              <p className="ai-response-text">{llmResponse}</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

// Admin Panel Component
function AdminPanel({ showInfoModal }) {
  const { t } = useContext(LanguageContext);

  // --- DEMO SIMULATION: Pending subscriptions managed locally ---
  const [pendingSubscriptions, setPendingSubscriptions] = useState([
    { id: 'sub1', driverName: 'Pedro García', transactionRef: 'TRX123456789', date: '2025-07-15' },
    { id: 'sub2', driverName: 'Laura Fernández', transactionRef: 'TRX987654321', date: '2025-07-16' },
    { id: 'sub3', driverName: 'Roberto Soto', transactionRef: 'TRXABCDEF123', date: '2025-07-17' },
  ]);
  // --- END DEMO SIMULATION ---

  const [stats] = useState({
    registeredUsers: 1500,
    tripsLastMonth: 5200,
    subscriptionsLastMonth: 85,
  });

  const handleActivateSubscription = (id, driverName) => {
    // --- DEMO SIMULATION: Remove from local state ---
    setPendingSubscriptions(prev => prev.filter(sub => sub.id !== id));
    showInfoModal(t.subscriptionActivated.replace('%DRIVER_NAME%', driverName));
    // --- END DEMO SIMULATION ---
  };

  return (
    <div className="panel-container">
      <div className="admin-stats-grid">
        <div className="stat-card stat-blue">
          <h3 className="stat-title"><BarChart size={24} className="icon-left" /> {t.lastMonthStats}</h3>
          <div className="stat-list">
            <p className="stat-item"><Users size={20} className="icon-left icon-indigo" /> {t.registeredUsers} <span className="stat-value">{stats.registeredUsers}</span></p>
            <p className="stat-item"><Car size={20} className="icon-left icon-indigo" /> {t.tripsCompleted} <span className="stat-value">{stats.tripsLastMonth}</span></p>
            <p className="stat-item"><DollarSign size={20} className="icon-left icon-green" /> {t.activeSubscriptions} <span className="stat-value">{stats.subscriptionsLastMonth}</span></p>
          </div>
        </div>

        <div className="stat-card stat-green">
          <h3 className="stat-title"><CheckCircle size={24} className="icon-left" /> {t.subscriptionVerification}</h3>
          {pendingSubscriptions.length > 0 ? (
            <div className="subscriptions-list">
              {pendingSubscriptions.map((sub) => (
                <div key={sub.id} className="subscription-item">
                  <div>
                    <p className="subscription-driver-name">{sub.driverName}</p>
                    <p className="subscription-detail">{t.transactionRefShort} <span className="transaction-ref">{sub.transactionRef}</span></p>
                    <p className="subscription-detail">{t.date}: {sub.date}</p>
                  </div>
                  <button
                    onClick={() => handleActivateSubscription(sub.id, sub.driverName)}
                    className="btn btn-activate-subscription icon-btn"
                  >
                    <CheckCircle size={16} className="icon-left" />
                    <span>{t.activate}</span>
                  </button>
                </div>
              ))}
            </div>
          ) : (
            <p className="no-data-message">{t.noPendingSubscriptions}</p>
          )}
        </div>
      </div>
      <p className="info-text small-text margin-top">
        {t.noteSimulation}
      </p>
    </div>
  );
}

export default App;