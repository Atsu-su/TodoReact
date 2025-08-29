import React, { useState, useCallback, useMemo } from 'react';
import { Todo, TodoState } from './TodoTypes';
import Pagination from './TodoPagination';

// ・[type]: 'text' or 'id'でtext検索とid検索を切り替える
// ・IDでも検索できる
// ・20-30のようにIDの幅で検索できる

// ・検索語を入力時にMove to Pageのページ数を初期化する
// 　⇒const [isInputting, setIsInputting] = useState<boolean>(false);
// 　⇒useEffect()を使って再レンダリング後にfalseへ戻す
// 　⇒Paginationコンポーネントを修正する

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
    setPage(1); 
  }, []);

  return (
    <div className="search" style={{marginTop: '30px', width: '300px'}}>
      <h2 style={{lineHeight: '1', margin: '0 0 30px 0'}}>調査します！</h2>
      <input type="text" onChange={(e) => handleSearch(e, state)} style={{
        margin: '0',
        width:'100%',
        height: '24px',
        fontSize: '14px',
        display: 'block'
      }} />
      {/* この辺りのスタイルを修正する */}
      {/* 次はここから */}
      <div style={{marginTop: '5px', height: '140px'}}>
        {!isResultEmpty && paginatedResults && paginatedResults.map((todo, index) => {
          // 検索結果の表示件数は5件が最大
          return (
              <div style={{
                marginBottom: '3px',
                display: 'grid',
                gridTemplateColumns: todo!.completed ? '40px 25px 1fr' : '40px 1fr',
                columnGap: '10px'
              }}>
                <p style={{margin: '0 0 0 8px'}}>{todo.id}</p>
                {todo!.completed && (
                  <p style={{
                    margin: '0',
                    position: 'relative',
                    top: '5px',
                    color: 'green',
                    fontSize: '10px',
                    fontWeight: 'bold'
                  }}>DONE</p>
                )}
                <p style={{margin: '0'}}>{todo!.text}</p>
              </div>
          )
        })}
        {isResultEmpty && <p style={{margin: '10px 0 0', paddingLeft: '20px', fontWeight: 'bold', lineHeight: '1', textAlign: 'left'}}>no results</p>}
      </div>
      <div style={{
        width: '100%',
        display: 'grid',
        placeContent: 'center',
      }}>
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