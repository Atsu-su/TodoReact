import React, { useCallback } from 'react';
import { TodoAction } from './TodoTypes';

interface FilterButtonsProps {
  filterType: 'all' | 'completed' | 'active';
  setPage: React.Dispatch<React.SetStateAction<number>>;
  dispatch: React.Dispatch<TodoAction>;
}

const FilterButtons = ({filterType, setPage, dispatch}: FilterButtonsProps) => {
  const displayTodos = useCallback((action: TodoAction) => {
    dispatch(action);
    setPage(1); // ページを1にリセット
  }, [dispatch, setPage]);

  return (
    <div style={{display: 'flex', justifyContent: 'center', gap: '10px'}}>
      <button
        onClick={() => displayTodos({type: 'DISPLAY_ALL_TODO'}) }
        style={filterType === 'all' ? {backgroundColor: 'black', color: 'white'} : {}}
      >ぜんひょうじ</button>
      <button
        onClick={() => displayTodos({type: 'DISPLAY_COMPLETE_TODO'})}
        style={filterType === 'completed' ? {backgroundColor: 'black', color: 'white'} : {}}
      >かんりょうを表示</button>
      <button
        onClick={() => displayTodos({type: 'DISPLAY_ACTIVE_TODO'})}
        style={filterType === 'active' ? {backgroundColor: 'black', color: 'white'} : {}}
      >みかんりょうを表示</button>
    </div>
  );
}

export default FilterButtons;