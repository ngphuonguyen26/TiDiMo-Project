import {useState} from 'react';
import styles from './TarotWidget.module.css'


//du lieu que mau 

const sampleFortunes = [
    { name: "Bánh Ép Chị Huệ", tag: "Ăn vặt / Chiều", message: "Vũ trụ mách bảo dạ dày bạn đang cần chút giòn rụm và cay nồng đặc sản Huế!" },
  { name: "Cà Phê Muối Bến Nghé", tag: "Chill / Sáng", message: "Một ngụm vị mặn ngọt hài hòa sẽ giúp tâm trí bạn thấu suốt mọi hành trình." },
  { name: "Cơm Hến Hoa Đông", tag: "Đậm đà / Trưa", message: "Đừng lăn tăn nữa, vị cay xé lưỡi này chính là năng lượng bạn đang thiếu." }
]

function TarotWidget() {
    const [isFlipped, setIsFlipped] = useState(false);
    const [fortune, setFortune] = useState(sampleFortunes[0]);

    const handleDrawCard = () => {
        if (!isFlipped) {
            //chon ngau nhien mot the
            const randomIdx = Math.floor(Math.random() * sampleFortunes.length);
            setFortune(sampleFortunes[randomIdx]);
            setIsFlipped(true);

        } else {
            setIsFlipped(false);
        }
    };
    return (
        <div className={styles.card}>
            <div className={styles.ctner}>
                <span>🔮</span>
                <h3>Góc tâm linh</h3>
            </div>
            <p>Nếu bạn và đồng bọn không biết đi đâu, hãy để vũ trụ giải cứu</p>

            <div className={styles.perspectiveCard} onClick={handleDrawCard}>
                <div className={`${styles.tarotinner} ${isFlipped ? `${styles.flipped}` : ''}`} >
                    <div className={styles.tarotfront}>
                        <span>Chạm để rút thẻ</span>
                    </div>
                    <div className={styles.tarotback}>
                        <span className={styles.span1}>Điểm hẹn của bạn</span>
                        <h4>{fortune.name}</h4>
                        <span className={styles.span2}>{fortune.tag}</span>
                        <p>"{fortune.message}"</p>
                        <span className={styles.span3}>(Nhấn lại để rút thẻ mới)</span>
                    </div>
                </div>
            </div>

        </div>
    );
}

export default TarotWidget;