import React, { useState, useCallback, useMemo } from 'react';
import { Todo, TodoState } from './TodoTypes';
import Pagination from './TodoPagination';

interface SearchProps {
  state: TodoState;
}

function Search({state}: SearchProps) {
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [page, setPage] = useState<number>(1);

  const RESULT_PER_PAGE = 5; // 1ページあたりの表示件数
  const allResults: Array<Todo> = useMemo(() => {
    if (searchQuery.trim() === '') return [];
    return state.todos.filter(todo => todo.text.includes(searchQuery))
  }, [searchQuery, state.todos]);
  const isResultEmpty: boolean = allResults.length === 0;
  const totalPages: number = Math.ceil(allResults.length / RESULT_PER_PAGE);

  const startIndex = (page - 1) * RESULT_PER_PAGE;
  const endIndex: number = startIndex + RESULT_PER_PAGE; // sliceを使うので+1でOK
  const paginatedResults: Array<Todo> = allResults.slice(startIndex, endIndex);

  // 入力された時はsearchQueryを更新
  const handleSearch = useCallback((e: React.ChangeEvent<HTMLInputElement>, state: TodoState) => {
    const input = e.target.value;
    setSearchQuery(input);
  }, []);

    // ----------------------------------------------------------------
    // ここをどう表現するか
    // // ページネーションのための
    // if (result.length === 0 && page - 1 < 1) {
    //   isResultEmpty = true; // ページ1でタスクがない場合は空とする
    // } else if (result.length === 0 && page - 1 >= 1) {
    //   isResultEmpty = false; // ページ1以外でタスクがない場合は空ではない
    //   setPage(page - 1); // 前のページに移動
    // }
    // ----------------------------------------------------------------

  return (
    <div className="search" style={{marginTop: '30px', width: '200px'}}>
      <h2 style={{lineHeight: '1', margin: '0 0 30px 0'}}>調査します！</h2>
      <input type="text" onChange={(e) => handleSearch(e, state)} style={{margin: '0 auto', width:'180px', height: '24px', fontSize: '14px', display: 'block'}} />

      {/* この辺りのスタイルを修正する */}
      {/* 次はここから */}
      <div style={{height: '120px'}}>
        {!isResultEmpty && paginatedResults && paginatedResults.map((todo) => {
          // 検索結果の表示件数は5件が最大
          return (
              <div style={{display: 'grid', gridTemplateColumns: todo!.completed ? '40px 40px 1fr' : '40px 1fr', columnGap: '10px'}}>
                <p style={{margin: '0 0 0 5px'}}>{todo.id}</p>
                {todo!.completed && (
                  <p style={{margin: '0', color: 'green', fontSize: '10px', fontWeight: 'bold'}}>DONE</p>
                )}
                <p style={{margin: '0'}}>{todo!.text}</p>
              </div>
          )
        })}
        {isResultEmpty && <p style={{margin: '10px 0 0', listStyle: 'none', fontWeight: 'bold', lineHeight: '1', textAlign: 'center'}}>no results</p>}
      </div>
      <div style={{
        width: '200px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center'}}>
        <Pagination
          isTargetEmpty={isResultEmpty}
          page={page}
          totalPages={totalPages}
          setPage={setPage}
        />
      </div>
    </div>
  );
}

export default Search;