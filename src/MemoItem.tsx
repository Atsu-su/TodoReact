import MemoData from './MemoData'

interface MemoItemProps {
  message: string;
  createdAt: Date;
  index: number;
  key: number;
  itemKey: number;
  isChecked: boolean;
  onCheckboxChange: (itemKey: number, isChecked: boolean) => void;
}

function MemoItem (props: MemoItemProps) {
  const th = {
    textAlign: 'left' as const,
    width: '70px'
  }

  const td = {
    textAlign: 'right' as const,
    width: '150px'
  }

  let d = new Date ((props.createdAt));
  let date = `${(d.getMonth() + 1).toString().padStart(2, '0')}/${d.getDate().toString().padStart(2, '0')} ${d.getHours().toString().padStart(2, '0')}:${d.getMinutes().toString().padStart(2, '0')}`; 

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    props.onCheckboxChange(props.itemKey, e.target.checked);
  }

  return (
    <tr>
      <input
        type="checkbox"
        name="delete"
        value={props.itemKey}
        checked={props.isChecked}
        onChange={handleChange}
      />
      <th style={th}>No.{props.index}</th>
      <td style={td}>{props.message}</td>
      <td style={td}>{date}</td>
    </tr>
  )
}

export default MemoItem;

// interface MemoItemProps {
//   message: string;
//   createdAt: Date;
//   index: number;
//   itemKey: number;
//   isChecked: boolean;
//   onCheckboxChange: (index: number, isChecked: boolean) => void;
// }

// function MemoItem (props: MemoItemProps) {
//   const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
//     props.onCheckboxChange(props.itemKey, event.target.checked);
//   };

//   // スタイルとdate処理は同じ...
  
//   return (
//     <tr>
//       <td>
//         <input 
//           type="checkbox" 
//           name="delete" 
//           value={props.itemKey}
//           checked={props.isChecked}
//           onChange={handleChange}
//         />
//       </td>
//       <th style={th}>No.{props.index}</th>
//       <td style={td}>{props.message}</td>
//       <td style={td}>{date}</td>
//     </tr>
//   )
// }