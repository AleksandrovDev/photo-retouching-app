import React from 'react';
import { useDrag, useDrop } from 'react-dnd';

export default function Draggable({
	isDragging,
	children,
	id,
	index,
	moveImage,
}) {
	const [{ opacity }, dragRef] = useDrag(
		() => ({
			type: 'image',
			item: () => {
				return { id, index };
			},
			collect: (monitor) => ({
				opacity: monitor.isDragging() ? 0.5 : 1,
			}),
		}),
		[]
	);

	const ref = React.useRef(null);

	const [, drop] = useDrop({
		accept: 'image',
		hover: (item: any, monitor) => {
			if (!ref.current) {
				return;
			}
			const dragIndex = item.index;
			const hoverIndex = index;

			if (dragIndex === hoverIndex) {
				return;
			}

			const hoverBoundingRect = ref.current?.getBoundingClientRect();
			const hoverMiddleY =
				(hoverBoundingRect.bottom - hoverBoundingRect.top) / 2;

			const clientOffset = monitor.getClientOffset();
			const hoverClientY = clientOffset.y - hoverBoundingRect.top;

			if (dragIndex < hoverIndex && hoverClientY < hoverMiddleY) {
				return;
			}

			if (dragIndex > hoverIndex && hoverClientY > hoverMiddleY) {
				return;
			}

			moveImage(dragIndex, hoverIndex);

			item.index = hoverIndex;
		},
	});

	dragRef(drop(ref));

	return (
		<div
			ref={ref}
			style={{ opacity, width: 'fit-content', zIndex: 1 }}
		>
			{children}
		</div>
	);
}
