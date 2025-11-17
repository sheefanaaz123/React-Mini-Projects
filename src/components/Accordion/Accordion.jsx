import React, { useState } from 'react';

export default function Accordion() {
  const [accordionStatus, setAccordionStatus] = useState({
    0: false,
    1: false,
    2: false,
  });

  const accordionItems = [
    {
      id: '0',
      title: 'HTML',
      content:
        'The HyperText Markup Language or HTML is the standard markup language for documents designed to be displayed in a web browser.',
    },
    {
      id: '1',
      title: 'CSS',
      content:
        'Cascading Style Sheets is a style sheet language used for describing the presentation of a document written in a markup language such as HTML or XML.',
    },
    {
      id: '2',
      title: 'JavaScript',
      content:
        'JavaScript, often abbreviated as JS, is a programming language that is one of the core technologies of the World Wide Web, alongside HTML and CSS.',
    },
  ];

  const handleButtonClick = (idx) => {
    setAccordionStatus((prev) => ({
      ...prev,
      [idx]: !prev[idx],
    }));
  };
  return (
    <>
      {accordionItems.map((item, idx) => {
        return (
          <React.Fragment key={item.id}>
            <div>
              <span> {item.title} </span>
              <span>
                <span
                  style={{
                    display: 'inline-block',
                    transform: accordionStatus[idx]
                      ? 'rotate(-90deg)'
                      : 'rotate(90deg)',
                  }}
                  onClick={() => handleButtonClick(idx)}
                >
                  ▶
                </span>
              </span>
            </div>
            {accordionStatus[idx] && <div> {item.content} </div>}
          </React.Fragment>
        );
      })}
    </>
  );
}
