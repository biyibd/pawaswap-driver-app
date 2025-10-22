// Initialize Lucide icons
lucide.createIcons();

const {
  useState,
  useEffect,
  useRef
} = React;

// Main App Component
function PawaSwapApp() {
  const [currentScreen, setCurrentScreen] = useState('Home');
  const [showTopUpModal, setShowTopUpModal] = useState(false);
  const [showWithdrawModal, setShowWithdrawModal] = useState(false);
  const [showSwapModal, setShowSwapModal] = useState(false);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [authMethod, setAuthMethod] = useState('fingerprint');
  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState('card');
  const [selectedAmount, setSelectedAmount] = useState(500);
  const [viewMode, setViewMode] = useState('list');
  const [searchQuery, setSearchQuery] = useState('');
  const [withdrawAmount, setWithdrawAmount] = useState('');
  const [customAmount, setCustomAmount] = useState('');
  const [selectedBank, setSelectedBank] = useState('');
  const [accountNumber, setAccountNumber] = useState('');
  const [batteryLevel, setBatteryLevel] = useState(85);
  const [walletBalance, setWalletBalance] = useState(12500);

  // Mock data
  const transactions = [
    { id: '1', location: 'Ring Road Central', amount: -3500, date: 'Today • 10:25 PM', ref: 'SWP1761081922820', status: 'Completed' },
    { id: '2', location: 'Bodija Market Station', amount: -3500, date: 'Today • 2:15 PM', ref: 'SWP1761081893137', status: 'Completed' },
    { id: '3', location: 'UI Main Gate Hub', amount: -3500, date: 'Yesterday • 4:30 PM', ref: 'SWP1761081266945', status: 'Completed' },
  ];

  const stations = [
    { 
      id: '1', 
      name: 'Bodija Market Station', 
      address: 'Bodija Market, Ibadan North, Oyo State', 
      hours: '24/7', 
      available: 15, 
      cost: 3500, 
      tags: ['e-bike', 'e-tricycle'],
      distance: '1.2 km'
    },
    { 
      id: '2', 
      name: 'UI Main Gate Hub', 
      address: 'University of Ibadan Main Gate, Ibadan', 
      hours: '6AM - 11PM', 
      available: 8, 
      cost: 3500, 
      tags: ['e-bike'],
      distance: '2.5 km'
    },
    { 
      id: '3', 
      name: 'Agodi Gate Station', 
      address: 'Agodi Gate, Ibadan', 
      hours: '24/7', 
      available: 12, 
      cost: 3500, 
      tags: ['e-bike', 'e-tricycle'],
      distance: '3.1 km'
    },
  ];

  const recentSwaps = [
    { id: '1', location: 'Agodi Gate Station', address: 'Agodi Gate, Ibadan', date: 'Today, 10:14 PM', cost: 3500, distance: '55km' },
    { id: '2', location: 'Ikeja Central Station', address: 'Allen Avenue, Ikeja, Lagos', date: 'Oct 20, 3:22 PM', cost: 3500, distance: '52km' },
  ];

  const banks = [
    'Access Bank', 'First Bank', 'GTBank', 'Zenith Bank', 'UBA', 'Union Bank', 
    'OPay', 'Moniepoint', 'PalmPay'
  ];

  const paymentMethods = [
    { id: 'card', name: 'Debit/Credit Card', icon: 'credit-card' },
    { id: 'opay', name: 'OPay', icon: 'dollar-sign' },
    { id: 'moniepoint', name: 'Moniepoint', icon: 'dollar-sign' },
    { id: 'bank', name: 'Bank Transfer', icon: 'building-2' },
  ];

  // Filter stations based on search
  const filteredStations = stations.filter(station =>
    station.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    station.address.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Handle battery swap
  const handleBatterySwap = () => {
    if (walletBalance < 3500) {
      alert('Insufficient Balance. Please top up your wallet to continue with battery swap.');
      return;
    }
    setShowSwapModal(false);
    setShowAuthModal(true);
    
    // Simulate authentication process
    setTimeout(() => {
      setShowAuthModal(false);
      setWalletBalance(walletBalance - 3500);
      setBatteryLevel(100);
      setShowSuccessModal(true);
    }, 2000);
  };

  // Handle top up
  const handleTopUp = () => {
    const amount = customAmount ? parseInt(customAmount) : selectedAmount;
    if (amount > 0) {
      setWalletBalance(walletBalance + amount);
      setShowTopUpModal(false);
      setCustomAmount('');
      alert(`Success! ₦${amount.toLocaleString()} has been added to your wallet!`);
    }
  };

  // Handle withdraw
  const handleWithdraw = () => {
    const amount = parseInt(withdrawAmount);
    if (amount > 0 && amount <= walletBalance) {
      if (!selectedBank || !accountNumber) {
        alert('Error: Please fill in all bank details');
        return;
      }
      setWalletBalance(walletBalance - amount - 50);
      setShowWithdrawModal(false);
      setWithdrawAmount('');
      setSelectedBank('');
      setAccountNumber('');
      alert(`Success! ₦${amount.toLocaleString()} withdrawal request submitted!`);
    } else {
      alert('Error: Invalid amount or insufficient balance');
    }
  };

  // Header Component
  const Header = ({ showBack = false, onBackPress, title }) => {
    return React.createElement('div', { className: 'header' },
      showBack && React.createElement('button', {
        onClick: onBackPress || (() => setCurrentScreen('Home')),
        className: 'backButton'
      }, React.createElement('i', { className: 'lucide lucide-arrow-left' })),
      React.createElement('div', { className: 'headerLeft' },
        React.createElement('div', { className: 'logo' },
          React.createElement('i', { className: 'lucide lucide-zap' })
        ),
        React.createElement('div', null,
          React.createElement('div', { className: 'headerTitle' }, title || 'PawaSwap'),
          React.createElement('div', { className: 'headerSubtitle' }, 'Fortune Cleantech')
        )
      ),
      React.createElement('button', { className: 'notificationButton' },
        React.createElement('i', { className: 'lucide lucide-bell' }),
        React.createElement('div', { className: 'notificationDot' })
      )
    );
  };

  // Bottom Navigation
  const BottomNav = () => {
    const navItems = [
      { id: 'Home', icon: 'home', label: 'Home' },
      { id: 'Analytics', icon: 'trending-up', label: 'Analytics' },
      { id: 'Swap', icon: 'refresh-cw', label: 'Swap' },
      { id: 'Wallet', icon: 'wallet', label: 'Wallet' },
      { id: 'Profile', icon: 'user', label: 'Profile' }
    ];

    return React.createElement('div', { className: 'bottomNav' },
      navItems.map(item => 
        React.createElement('button', {
          key: item.id,
          className: `navItem ${currentScreen === item.id ? 'navItemActive' : ''}`,
          onClick: () => setCurrentScreen(item.id)
        },
          React.createElement('i', { 
            className: `lucide lucide-${item.icon}` 
          }),
          React.createElement('div', { 
            className: `navText ${currentScreen === item.id ? 'navTextActive' : ''}` 
          }, item.label)
        )
      )
    );
  };

  // Home Screen
  const HomeScreen = () => {
    return React.createElement('div', { className: 'screen' },
      React.createElement(Header),
      React.createElement('div', { className: 'content' },
        React.createElement('div', { className: 'welcomeText' }, 'Welcome back, Oluwabiyi!'),
        React.createElement('div', { className: 'dateText' }, new Date().toLocaleDateString('en-US', { 
          weekday: 'long', 
          year: 'numeric', 
          month: 'long', 
          day: 'numeric' 
        })),
        
        // Battery Card
        React.createElement('div', { className: 'batteryCard' },
          React.createElement('div', { className: 'batteryLabel' }, 'Current Battery'),
          React.createElement('div', { className: 'batteryDisplay' },
            React.createElement('div', { className: 'batteryPercent' }, `${batteryLevel}%`),
            React.createElement('i', { className: 'lucide lucide-battery' })
          ),
          React.createElement('div', { className: 'batteryBar' },
            React.createElement('div', { 
              className: 'batteryBarFill', 
              style: { width: `${batteryLevel}%` } 
            })
          ),
          React.createElement('div', { className: 'batteryFooter' },
            React.createElement('div', { className: 'rangeInfo' },
              React.createElement('i', { className: 'lucide lucide-zap' }),
              React.createElement('div', { className: 'rangeText' }, `~${Math.round(batteryLevel * 0.8)} km range`)
            ),
            React.createElement('button', { 
              className: 'swapButton',
              onClick: () => setCurrentScreen('Swap')
            }, React.createElement('div', { className: 'swapButtonText' }, 'Swap Now'))
          )
        ),
        
        // Stats Cards
        React.createElement('div', { className: 'statsRow' },
          React.createElement('div', { className: 'statCard' },
            React.createElement('div', { className: 'statIconBlue' },
              React.createElement('i', { className: 'lucide lucide-refresh-cw' })
            ),
            React.createElement('div', { className: 'statLabel' }, 'Total Swaps'),
            React.createElement('div', { className: 'statValue' }, '24'),
            React.createElement('div', { className: 'statSubtext' }, 'all time')
          ),
          React.createElement('div', { className: 'statCard' },
            React.createElement('div', { className: 'statIconPurple' },
              React.createElement('i', { className: 'lucide lucide-navigation' })
            ),
            React.createElement('div', { className: 'statLabel' }, 'Distance'),
            React.createElement('div', { className: 'statValue' }, '892km'),
            React.createElement('div', { className: 'statSubtext' }, 'traveled')
          ),
          React.createElement('div', { className: 'statCard' },
            React.createElement('div', { className: 'statIconGreen' },
              React.createElement('i', { className: 'lucide lucide-wallet' })
            ),
            React.createElement('div', { className: 'statLabel' }, 'Balance'),
            React.createElement('div', { className: 'statValue' }, `₦${walletBalance.toLocaleString()}`),
            React.createElement('div', { className: 'statSubtext' }, 'available')
          )
        ),
        
        // Action Buttons
        React.createElement('div', { className: 'actionRow' },
          React.createElement('button', {
            className: 'actionButtonPrimary',
            onClick: () => setCurrentScreen('Swap')
          },
            React.createElement('i', { className: 'lucide lucide-map-pin' }),
            React.createElement('div', { className: 'actionButtonPrimaryText' }, 'Find Station'),
            React.createElement('div', { className: 'actionButtonSubtext' }, 'Locate nearby swap points')
          ),
          React.createElement('button', {
            className: 'actionButtonSecondary',
            onClick: () => setShowTopUpModal(true)
          },
            React.createElement('i', { className: 'lucide lucide-arrow-up-right' }),
            React.createElement('div', { className: 'actionButtonSecondaryText' }, 'Top Up'),
            React.createElement('div', { className: 'actionButtonSubtext' }, 'Add funds to wallet')
          )
        ),
        
        // Recent Swaps
        React.createElement('div', { className: 'sectionHeader' },
          React.createElement('div', { className: 'sectionTitle' }, 'Recent Swaps'),
          React.createElement('button', { 
            onClick: () => setCurrentScreen('Wallet')
          }, React.createElement('div', { className: 'viewAllText' }, 'View All →'))
        ),
        
        recentSwaps.map(swap =>
          React.createElement('div', { key: swap.id, className: 'swapItem' },
            React.createElement('div', { className: 'swapIcon' },
              React.createElement('i', { className: 'lucide lucide-map-pin' })
            ),
            React.createElement('div', { className: 'swapDetails' },
              React.createElement('div', { className: 'swapLocation' }, swap.location),
              React.createElement('div', { className: 'swapAddress' }, swap.address),
              React.createElement('div', { className: 'swapDate' }, swap.date)
            ),
            React.createElement('div', { className: 'swapRight' },
              React.createElement('div', { className: 'swapCost' }, `₦${swap.cost.toLocaleString()}`),
              React.createElement('div', { className: 'swapDistance' }, swap.distance)
            )
          )
        )
      )
    );
  };

  // Swap Screen
  const SwapScreen = () => {
    return React.createElement('div', { className: 'screen' },
      React.createElement(Header, { 
        showBack: true, 
        onBackPress: () => setCurrentScreen('Home') 
      }),
      
      React.createElement('div', { className: 'searchContainer' },
        React.createElement('div', { className: 'searchBar' },
          React.createElement('i', { className: 'lucide lucide-search' }),
          React.createElement('input', {
            className: 'searchInput',
            placeholder: 'Search stations in Ibadan...',
            value: searchQuery,
            onChange: (e) => setSearchQuery(e.target.value)
          })
        ),
        React.createElement('button', { className: 'filterButton' },
          React.createElement('i', { className: 'lucide lucide-filter' })
        )
      ),

      React.createElement('div', { className: 'locationInfo' },
        React.createElement('i', { className: 'lucide lucide-map-pin' }),
        React.createElement('div', { className: 'locationText' }, 'Showing stations in Ibadan, Oyo State')
      ),

      // View Toggle
      React.createElement('div', { className: 'viewToggle' },
        React.createElement('button', {
          className: `viewButton ${viewMode === 'map' ? 'viewButtonActive' : ''}`,
          onClick: () => setViewMode('map')
        },
          React.createElement('i', { className: 'lucide lucide-map' }),
          React.createElement('div', { 
            className: `viewButtonText ${viewMode === 'map' ? 'viewButtonTextActive' : ''}` 
          }, 'Map View')
        ),
        React.createElement('button', {
          className: `viewButton ${viewMode === 'list' ? 'viewButtonActive' : ''}`,
          onClick: () => setViewMode('list')
        },
          React.createElement('div', { className: 'listIcon' },
            React.createElement('div', { className: 'listIconBar' }),
            React.createElement('div', { className: 'listIconBar' }),
            React.createElement('div', { className: 'listIconBar' })
          ),
          React.createElement('div', { 
            className: `viewButtonText ${viewMode === 'list' ? 'viewButtonTextActive' : ''}` 
          }, 'List View')
        )
      ),

      viewMode === 'map' ? 
        React.createElement('div', { className: 'mapPlaceholder' },
          React.createElement('i', { className: 'lucide lucide-map' }),
          React.createElement('div', { className: 'mapPlaceholderText' }, 'Map View - Interactive map would be integrated here'),
          React.createElement('div', { className: 'stationsCount' }, `${stations.length} stations near you`)
        )
      :
        React.createElement('div', { className: 'stationsList' },
          filteredStations.map(station =>
            React.createElement('div', { key: station.id, className: 'stationCard' },
              React.createElement('div', { className: 'stationHeader' },
                React.createElement('div', { className: 'stationName' }, station.name),
                React.createElement('button', { className: 'navigationButton' },
                  React.createElement('i', { className: 'lucide lucide-navigation' })
                )
              ),
              React.createElement('div', { className: 'stationInfo' },
                React.createElement('i', { className: 'lucide lucide-map-pin' }),
                React.createElement('div', { className: 'stationAddress' }, station.address)
              ),
              React.createElement('div', { className: 'stationInfo' },
                React.createElement('i', { className: 'lucide lucide-clock' }),
                React.createElement('div', { className: 'stationHours' }, station.hours)
              ),
              React.createElement('div', { className: 'stationFooter' },
                React.createElement('div', { className: 'availabilityInfo' },
                  React.createElement('i', { className: 'lucide lucide-battery' }),
                  React.createElement('div', { className: 'availabilityText' }, `${station.available} available`),
                  React.createElement('div', { className: 'subtext' }, 'charged batteries')
                ),
                React.createElement('div', { className: 'costInfo' },
                  React.createElement('i', { className: 'lucide lucide-zap' }),
                  React.createElement('div', { className: 'costText' }, `₦${station.cost.toLocaleString()}`),
                  React.createElement('div', { className: 'subtext' }, 'per swap')
                )
              ),
              React.createElement('div', { className: 'tags' },
                station.tags.map(tag =>
                  React.createElement('div', { key: tag, className: 'tag' },
                    React.createElement('div', { className: 'tagText' }, tag)
                  )
                )
              ),
              React.createElement('button', {
                className: 'swapNowButton',
                onClick: () => setShowSwapModal(true)
              }, React.createElement('div', { className: 'swapNowButtonText' }, 'Swap Now'))
            )
          )
        )
    );
  };

  // Wallet Screen
  const WalletScreen = () => {
    return React.createElement('div', { className: 'screen' },
      React.createElement(Header, { 
        showBack: true, 
        onBackPress: () => setCurrentScreen('Home') 
      }),
      
      React.createElement('div', { className: 'content' },
        React.createElement('div', { className: 'screenTitle' }, 'Wallet'),
        React.createElement('div', { className: 'screenSubtitle' }, 'Manage your funds and transactions'),

        // Wallet Balance Card
        React.createElement('div', { className: 'walletBalanceCard' },
          React.createElement('div', { className: 'walletHeader' },
            React.createElement('div', { className: 'walletLabel' }, 'Wallet Balance'),
            React.createElement('i', { className: 'lucide lucide-wallet' })
          ),
          React.createElement('div', { className: 'walletBalance' }, `₦${walletBalance.toLocaleString()}`),
          React.createElement('div', { className: 'walletActivity' },
            React.createElement('div', { className: 'activityText' }, 'This month\'s activity'),
            React.createElement('div', { className: 'activityPercent' }, '📈 18% increase')
          )
        ),

        // Action Buttons
        React.createElement('div', { className: 'walletActions' },
          React.createElement('button', {
            className: 'walletActionPrimary',
            onClick: () => setShowTopUpModal(true)
          },
            React.createElement('i', { className: 'lucide lucide-arrow-up-right' }),
            React.createElement('div', { className: 'walletActionText' }, 'Top Up'),
            React.createElement('div', { className: 'walletActionSubtext' }, 'Add funds')
          ),
          React.createElement('button', {
            className: 'walletActionSecondary',
            onClick: () => setShowWithdrawModal(true)
          },
            React.createElement('i', { className: 'lucide lucide-arrow-up-right', style: { transform: 'rotate(180deg)' } }),
            React.createElement('div', { className: 'walletActionText' }, 'Withdraw'),
            React.createElement('div', { className: 'walletActionSubtext' }, 'Cash out')
          )
        ),

        // Transaction History
        React.createElement('div', { className: 'sectionTitle' }, 'Transaction History'),
        transactions.map(transaction =>
          React.createElement('div', { key: transaction.id, className: 'transactionItem' },
            React.createElement('div', { className: 'transactionIcon' },
              React.createElement('i', { className: 'lucide lucide-refresh-cw' })
            ),
            React.createElement('div', { className: 'transactionDetails' },
              React.createElement('div', { className: 'transactionTitle' }, 'Battery swap at'),
              React.createElement('div', { className: 'transactionLocation' }, transaction.location),
              React.createElement('div', { className: 'transactionDate' }, transaction.date),
              React.createElement('div', { className: 'transactionRef' }, `Ref: ${transaction.ref}`)
            ),
            React.createElement('div', { className: 'transactionRight' },
              React.createElement('div', { className: 'transactionAmount' }, `-₦${Math.abs(transaction.amount).toLocaleString()}`),
              React.createElement('div', { className: 'transactionStatus' },
                React.createElement('i', { className: 'lucide lucide-check-circle-2' }),
                React.createElement('div', { className: 'transactionStatusText' }, transaction.status)
              )
            )
          )
        )
      )
    );
  };

  // Modal Component
  const Modal = ({ show, onClose, children }) => {
    if (!show) return null;
    
    return React.createElement('div', { 
      className: 'modalOverlay',
      onClick: onClose
    },
      React.createElement('div', { 
        className: 'modalContent',
        onClick: e => e.stopPropagation()
      }, children)
    );
  };

  // Top Up Modal
  const TopUpModal = () => {
    return React.createElement(Modal, {
      show: showTopUpModal,
      onClose: () => setShowTopUpModal(false)
    },
      React.createElement('div', { className: 'modalHeader' },
        React.createElement('div', { className: 'modalTitle' }, 'Top Up Wallet'),
        React.createElement('button', { 
          onClick: () => setShowTopUpModal(false)
        }, React.createElement('i', { className: 'lucide lucide-x' }))
      ),
      React.createElement('div', { className: 'modalSectionTitle' }, 'Select Amount'),
      React.createElement('div', { className: 'amountGrid' },
        [500, 1000, 2000, 5000].map(amount =>
          React.createElement('button', {
            key: amount,
            className: `amountButton ${selectedAmount === amount ? 'amountButtonActive' : ''}`,
            onClick: () => {
              setSelectedAmount(amount);
              setCustomAmount('');
            }
          }, React.createElement('div', {
            className: `amountText ${selectedAmount === amount ? 'amountTextActive' : ''}`
          }, `₦${amount}`))
        )
      ),
      React.createElement('input', {
        className: 'customAmountInput',
        placeholder: 'Or enter custom amount',
        type: 'number',
        value: customAmount,
        onChange: (e) => {
          setCustomAmount(e.target.value);
          setSelectedAmount(null);
        }
      }),
      React.createElement('div', { className: 'modalSectionTitle' }, 'Payment Method'),
      paymentMethods.map(method =>
        React.createElement('button', {
          key: method.id,
          className: `paymentOption ${selectedPaymentMethod === method.id ? 'paymentOptionActive' : ''}`,
          onClick: () => setSelectedPaymentMethod(method.id)
        },
          React.createElement('i', { className: `lucide lucide-${method.icon}` }),
          React.createElement('div', { className: 'paymentOptionText' }, method.name),
          selectedPaymentMethod === method.id && 
            React.createElement('i', { className: 'lucide lucide-check-circle-2' })
        )
      ),
      React.createElement('button', {
        className: 'modalButton',
        onClick: handleTopUp
      }, React.createElement('div', { className: 'modalButtonText' },
        `Top Up ₦${customAmount || selectedAmount || 0}`
      ))
    );
  };

  // Withdraw Modal
  const WithdrawModal = () => {
    return React.createElement(Modal, {
      show: showWithdrawModal,
      onClose: () => setShowWithdrawModal(false)
    },
      React.createElement('div', { className: 'modalHeader' },
        React.createElement('div', { className: 'modalTitle' }, 'Withdraw Funds'),
        React.createElement('button', { 
          onClick: () => setShowWithdrawModal(false)
        }, React.createElement('i', { className: 'lucide lucide-x' }))
      ),
      React.createElement('div', { className: 'inputLabel' }, 'Amount (₦)'),
      React.createElement('input', {
        className: 'input',
        placeholder: 'Enter amount',
        type: 'number',
        value: withdrawAmount,
        onChange: (e) => setWithdrawAmount(e.target.value)
      }),
      React.createElement('div', { className: 'inputLabel' }, 'Bank Name'),
      React.createElement('div', { className: 'bankList' },
        banks.map(bank =>
          React.createElement('button', {
            key: bank,
            className: `bankOption ${selectedBank === bank ? 'bankOptionActive' : ''}`,
            onClick: () => setSelectedBank(bank)
          }, React.createElement('div', {
            className: `bankOptionText ${selectedBank === bank ? 'bankOptionTextActive' : ''}`
          }, bank))
        )
      ),
      React.createElement('div', { className: 'inputLabel' }, 'Account Number'),
      React.createElement('input', {
        className: 'input',
        placeholder: '0000000000',
        type: 'number',
        value: accountNumber,
        onChange: (e) => setAccountNumber(e.target.value)
      }),
      React.createElement('div', { className: 'warningBox' },
        React.createElement('div', { className: 'warningText' },
          '⚠️ Withdrawals are processed within 24 hours. A fee of ₦50 applies.'
        )
      ),
      React.createElement('button', {
        className: `modalButton ${(!withdrawAmount || !selectedBank || !accountNumber) ? 'modalButtonDisabled' : ''}`,
        onClick: handleWithdraw,
        disabled: !withdrawAmount || !selectedBank || !accountNumber
      }, React.createElement('div', { className: 'modalButtonText' },
        `Withdraw ₦${withdrawAmount || 0}`
      ))
    );
  };

  // Swap Modal
  const SwapModal = () => {
    return React.createElement(Modal, {
      show: showSwapModal,
      onClose: () => setShowSwapModal(false)
    },
      React.createElement('div', { className: 'modalHeader' },
        React.createElement('div', { className: 'modalTitle' }, 'Start Battery Swap'),
        React.createElement('button', { 
          onClick: () => setShowSwapModal(false)
        }, React.createElement('i', { className: 'lucide lucide-x' }))
      ),
      React.createElement('div', { className: 'swapDetails' },
        React.createElement('div', { className: 'swapDetailRow' },
          React.createElement('div', { className: 'swapDetailLabel' }, 'Station'),
          React.createElement('div', { className: 'swapDetailValue' }, 'Bodija Market Station')
        ),
        React.createElement('div', { className: 'swapDetailRow' },
          React.createElement('div', { className: 'swapDetailLabel' }, 'Swap Cost'),
          React.createElement('div', { className: 'swapDetailValue' }, '₦3,500')
        ),
        React.createElement('div', { className: 'swapDetailRow' },
          React.createElement('div', { className: 'swapDetailLabel' }, 'Available Batteries'),
          React.createElement('div', { className: 'swapDetailValue', style: { color: '#22c55e' } }, '15')
        )
      ),
      React.createElement('div', { className: 'modalSectionTitle' }, 'Choose your authentication method'),
      React.createElement('div', { className: 'authOptions' },
        React.createElement('button', {
          className: `authOption ${authMethod === 'qr' ? 'authOptionActive' : ''}`,
          onClick: () => setAuthMethod('qr')
        },
          React.createElement('i', { className: 'lucide lucide-qr-code' }),
          React.createElement('div', { className: 'authOptionTitle' }, 'QR Code'),
          React.createElement('div', { className: 'authOptionSubtext' }, 'Scan station QR')
        ),
        React.createElement('button', {
          className: `authOption ${authMethod === 'fingerprint' ? 'authOptionActive' : ''}`,
          onClick: () => setAuthMethod('fingerprint')
        },
          React.createElement('i', { className: 'lucide lucide-fingerprint' }),
          React.createElement('div', { className: 'authOptionTitle' }, 'Fingerprint'),
          React.createElement('div', { className: 'authOptionSubtext' }, 'Use biometric')
        )
      ),
      React.createElement('button', {
        className: 'modalButton',
        onClick: handleBatterySwap
      }, React.createElement('div', { className: 'modalButtonText' },
        `Continue with ${authMethod === 'qr' ? 'QR Code' : 'Fingerprint'}`
      ))
    );
  };

  // Auth Modal
  const AuthModal = () => {
    return React.createElement(Modal, {
      show: showAuthModal,
      onClose: () => setShowAuthModal(false)
    },
      React.createElement('div', { className: 'authModalContent' },
        React.createElement('div', { className: 'modalHeader' },
          React.createElement('div', { className: 'modalTitle' }, 'Authenticating...'),
          React.createElement('button', { 
            onClick: () => setShowAuthModal(false)
          }, React.createElement('i', { className: 'lucide lucide-x' }))
        ),
        React.createElement('div', { className: 'authAnimation' },
          authMethod === 'fingerprint' ? 
            React.createElement('i', { className: 'lucide lucide-fingerprint' })
          :
            React.createElement('i', { className: 'lucide lucide-qr-code' })
        ),
        React.createElement('div', { className: 'authText' }, 'Authenticating...'),
        React.createElement('div', { className: 'authSubtext' }, 'Please wait while we verify your identity')
      )
    );
  };

  // Success Modal
  const SuccessModal = () => {
    return React.createElement(Modal, {
      show: showSuccessModal,
      onClose: () => setShowSuccessModal(false)
    },
      React.createElement('div', { className: 'successModalContent' },
        React.createElement('div', { className: 'modalHeader' },
          React.createElement('div', { className: 'modalTitle' }, 'Swap Complete!'),
          React.createElement('button', { 
            onClick: () => setShowSuccessModal(false)
          }, React.createElement('i', { className: 'lucide lucide-x' }))
        ),
        React.createElement('div', { className: 'successIcon' },
          React.createElement('i', { className: 'lucide lucide-check-circle-2' })
        ),
        React.createElement('div', { className: 'successTitle' }, 'Swap Successful!'),
        React.createElement('div', { className: 'successSubtitle' }, 'Your battery has been swapped successfully'),
        React.createElement('div', { className: 'successDetails' },
          React.createElement('div', { className: 'successDetailRow' },
            React.createElement('div', { className: 'successDetailLabel' }, 'New Battery'),
            React.createElement('div', { className: 'successDetailLabel' }, 'Cost')
          ),
          React.createElement('div', { className: 'successDetailRow' },
            React.createElement('div', { className: 'successDetailValue' }, '100%'),
            React.createElement('div', { className: 'successDetailValue' }, '₦3,500')
          ),
          React.createElement('div', { className: 'divider' }),
          React.createElement('div', { className: 'transactionId' }, 'Transaction ID: SWP1761081922823')
        ),
        React.createElement('button', {
          className: 'modalButton',
          onClick: () => {
            setShowSuccessModal(false);
            setCurrentScreen('Home');
          }
        }, React.createElement('div', { className: 'modalButtonText' }, 'Done'))
      )
    );
  };

  // Render current screen
  let CurrentScreen;
  switch (currentScreen) {
    case 'Swap':
      CurrentScreen = SwapScreen;
      break;
    case 'Wallet':
      CurrentScreen = WalletScreen;
      break;
    case 'Analytics':
    case 'Profile':
      // Placeholder for other screens
      CurrentScreen = () => React.createElement('div', { className: 'screen' },
        React.createElement(Header, { 
          showBack: true, 
          onBackPress: () => setCurrentScreen('Home'),
          title: currentScreen 
        }),
        React.createElement('div', { className: 'content' },
          React.createElement('div', { className: 'screenTitle' }, currentScreen),
          React.createElement('div', { className: 'screenSubtitle' }, `${currentScreen} screen coming soon`),
          React.createElement('button', {
            className: 'modalButton',
            onClick: () => setCurrentScreen('Home')
          }, React.createElement('div', { className: 'modalButtonText' }, 'Back to Home'))
        )
      );
      break;
    default:
      CurrentScreen = HomeScreen;
  }

  return React.createElement('div', { className: 'container' },
    React.createElement(CurrentScreen),
    React.createElement(BottomNav),
    React.createElement(TopUpModal),
    React.createElement(WithdrawModal),
    React.createElement(SwapModal),
    React.createElement(AuthModal),
    React.createElement(SuccessModal)
  );
}

// Render the app when Lucide is loaded
document.addEventListener('DOMContentLoaded', function() {
  const root = ReactDOM.createRoot(document.getElementById('root'));
  root.render(React.createElement(PawaSwapApp));
});