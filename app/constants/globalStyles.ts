import { StyleSheet } from 'react-native';

export const colors = {
  primary: '#A52A2A',   // Czerwień
  background: '#7E84A3', // Szary-niebieski
  cardBg: '#D1D1D1',    // Jasny szary
  textWhite: '#ffffff',
  textLight: '#cccccc',
  textDark: '#333333',
  white: '#ffffff',
  error: '#ffaaaa',
  gray: '#cccccc',
};

export const globalStyles = StyleSheet.create({
  // Ogólne kontenery
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  // Dodajemy to, aby tekst nie zlewał się z paskiem statusu
  safeArea: {
    paddingTop: 50, // Standardowa wysokość paska statusu + margines
  },
  centeredContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.background,
    padding: 20,
  },
  
  // Nagłówki
  headerMain: {
    backgroundColor: colors.cardBg,
    marginHorizontal: 30,
    marginTop: 60,
    padding: 15,
    borderRadius: 5,
    alignItems: 'center',
    elevation: 3,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: colors.white,
    // Usuwamy stąd sztywny marginTop, bo załatwi to safeArea
    marginBottom: 20,
    textAlign: 'center',
  },
  headerText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.textDark,
  },

  // Karty i Listy
  card: {
    backgroundColor: colors.white,
    flexDirection: 'row',
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
    alignItems: 'center',
  },
  configCard: {
    backgroundColor: colors.cardBg,
    borderRadius: 15,
    padding: 15,
    marginBottom: 20,
    elevation: 4,
  },
  configHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    borderBottomWidth: 1,
    borderBottomColor: '#bbb',
    paddingBottom: 10,
    marginBottom: 10,
  },
  configTitle: { 
    fontSize: 18, 
    fontWeight: 'bold', 
    color: colors.textDark 
  },
  modalItem: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    padding: 12, 
    borderBottomWidth: 1, 
    borderBottomColor: '#eee' 
  },

  // Przyciski
  buttonPrimary: {
    backgroundColor: colors.primary,
    paddingVertical: 15,
    paddingHorizontal: 40,
    borderRadius: 30,
    elevation: 5,
    alignItems: 'center',
  },
  buttonText: {
    color: colors.white,
    fontWeight: 'bold',
    fontSize: 16,
  },
  mainAddButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 20,
  },

  // Inputy
  input: {
    backgroundColor: colors.white,
    width: '100%',
    padding: 15,
    borderRadius: 10,
    fontSize: 18,
    marginBottom: 20,
    color: colors.textDark,
  },

  // Modal
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.7)',
    justifyContent: 'center',
    padding: 20,
  },
  modalContent: {
    backgroundColor: colors.white,
    borderRadius: 20,
    padding: 20,
    maxHeight: '80%',
  },
  
  // Pomocnicze
  emptyState: {
    alignItems: 'center',
    padding: 40,
  },
  whiteText: {
    color: colors.white,
  }
});