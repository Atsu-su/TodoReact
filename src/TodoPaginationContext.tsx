import React from 'react';

interface PaginationContextProps {
  isTargetEmpty: boolean;
  paginationStyle: 'left' | 'right' | 'both' | 'none';
  page?: number;
  totalPages?: number;
  // setPageもオプショナル？
  setPage: React.Dispatch<React.SetStateAction<number>>;
  // pageErrorMsg: string;
  // setPageErrorMsg: React.Dispatch<React.SetStateAction<string>>;
}

export const PaginationContext = React.createContext<PaginationContextProps | undefined>(undefined);

interface PaginationProviderProps {
  children: React.ReactNode;
  value: PaginationContextProps;
}

export const PaginationProvider: React.FC<PaginationProviderProps> = ({children, value}) => {
  return (
    <PaginationContext.Provider value={value}>
      {children}
    </PaginationContext.Provider>
  );
};

export const usePaginationContext = () => {
  const context = React.useContext(PaginationContext);
  if (context === undefined) {
    throw new Error('usePaginationContext must be used within a PaginationProvider');
  }
  return context;
};