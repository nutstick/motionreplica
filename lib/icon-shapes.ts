type Shape = {
  commands: string[];
  from: number[];
  to: number[];
  close?: boolean;
  fill?: boolean;
};
export const iconShapes: Record<string, Shape[]> = {
  'Arrow → Checkmark': [
    {
      commands: ['M', 'L', 'M', 'L', 'L'],
      from: [5, 12, 19, 12, 13, 6, 19, 12, 13, 18],
      to: [5, 12, 10, 17, 10, 17, 19, 7, 19, 7],
    },
  ],
  'Play → Pause': [
    {
      commands: ['M', 'L', 'L', 'L'],
      from: [7, 4, 12, 7, 12, 17, 7, 20],
      to: [6, 4, 10, 4, 10, 20, 6, 20],
      close: true,
      fill: true,
    },
    {
      commands: ['M', 'L', 'L', 'L'],
      from: [12, 7, 20, 12, 20, 12, 12, 17],
      to: [14, 4, 18, 4, 18, 20, 14, 20],
      close: true,
      fill: true,
    },
  ],

};
export const pathFor = (shape: Shape, points: number[]) =>
  shape.commands
    .map(
      (command, index) =>
        `${command}${points[index * 2]} ${points[index * 2 + 1]}`,
    )
    .join(' ') + (shape.close ? ' Z' : '');
