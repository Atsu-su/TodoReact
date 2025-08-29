import React, { useState, useCallback } from 'react';
import { usePaginationContext } from './TodoPaginationContext';

interface PaginationProps {
  isTargetEmpty: boolean;
  page: number;
  totalPages: number;
  setPage: React.Dispatch<React.SetStateAction<number>>;
}

const Pagination = ({isTargetEmpty, page, totalPages, setPage}: PaginationProps) => {
  const [hover, setHover] = useState<boolean>(false);
  const [pageErrorMsg, setPageErrorMsg] = useState<string>('');

  const paginationStyle: 'left' | 'right' | 'both' | 'none' = (() => {
    if (page === 1 && totalPages === 1) return 'none';
    if (page === 1 && totalPages > 1) return 'right';
    if (page > 1 && page < totalPages) return 'both';
    if (page === totalPages) return 'left';
    return 'none';
  })();

  const getPaginationLeftStyle = useCallback((paginationStyle: 'left' | 'right' | 'both' | 'none'): {visibility: 'visible' | 'hidden'} => {
    if ((paginationStyle === 'left' || paginationStyle === 'both')) {
      return {visibility: 'visible'};
    }
    return {visibility: 'hidden'};
  }, []);

  const getPaginationRightStyle = useCallback((paginationStyle: 'left' | 'right' | 'both' | 'none'): {visibility: 'visible' | 'hidden'} => {
    if (paginationStyle === 'right' || paginationStyle === 'both') {
      return {visibility: 'visible'};
    }
    return {visibility: 'hidden'};
  }, []);

  const setPageWithValidation = useCallback((
      e: React.ChangeEvent<HTMLInputElement>,
      maxPage: number,
      setPageErrorMsg: React.Dispatch<React.SetStateAction<string>>
    ) => {
    // 入力値の検証
    // 数字でない場合は何もしない
    if (isNaN(Number(e.target.value))) {
      setPageErrorMsg('半角数字を入力してください');
      return;
      // 入力値が1未満の場合は1に設定
    } else if ((Number(e.target.value) < 1) && e.target.value !== '' ) {
      setPageErrorMsg('1以上の数字を入力してください');
      setPage(1);
    // 入力値が最大ページ数を超えた場合は最大ページを設定
    } else if (Number(e.target.value) > maxPage) {
      setPageErrorMsg('');
      setPage(maxPage);
    } else if (e.target.value === '') {
      setPageErrorMsg('');
    } else {
      setPageErrorMsg('');
      setPage(Number(e.target.value));
    }
  }, []);

  return (
    <div>
      <div style={{
        width: '200px',
        color: isTargetEmpty ? 'transparent' : 'black',
        textAlign: 'center',
      }}>
        <span
          onClick={() => setPage(1)}
          onMouseOver={() => setHover(true)}
          onMouseOut={() => setHover(false)}
          style={(page === 1) ? {visibility: 'hidden'} : {cursor: hover ? 'pointer' : 'default'}}
        >
          FIRST&nbsp;&nbsp;
        </span>
        <span
          onClick={() => setPage(page! - 1)}
          style={{...getPaginationLeftStyle(paginationStyle), cursor: hover ? 'pointer' : 'default'}}
          onMouseOver={() => setHover(true)}
          onMouseOut={() => setHover(false)}
        >
          ⇐&nbsp;
        </span>
        <span>{page}/{totalPages}</span>
        <span
          onClick={() => setPage(page! + 1)}
          style={{...getPaginationRightStyle(paginationStyle), cursor: hover ? 'pointer' : 'default'}}
          onMouseOver={() => setHover(true)}
          onMouseOut={() => setHover(false)}
          >
            &nbsp;⇒
          </span>
        <span
          onClick={() => setPage(totalPages!)}
          style={(page === totalPages) ? {visibility: 'hidden'} : {cursor: hover ? 'pointer' : 'default'}}
          onMouseOver={() => setHover(true)}
          onMouseOut={() => setHover(false)}
        >
          &nbsp;&nbsp;LAST
        </span>
      </div>
      <div style={{
        width: '200px',
        marginTop: '10px',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        gap: '5px',
        visibility: isTargetEmpty ? 'hidden' : 'visible',
      }}>
        <span>Move to Page</span><input
          type="text"
          onChange={(e) => setPageWithValidation(e, totalPages!, setPageErrorMsg)}
          style={{
            marginRight: '4px',
            width: page! > 99 ? '25px' : '25px',
            textAlign: 'center',
          }}
        />
      </div>
      <div style={{
        width: '200px',
        height: '15px',
        color: 'red',
        fontSize: '10px',
        textAlign: 'center',
      }}>
        {pageErrorMsg &&
          <p style={{margin: '0'}}>
            {pageErrorMsg}
          </p>
        }
      </div>
    </div>
  );
};

export default Pagination;