import { Fragment } from "react";

/** Секоја реченица почнува во нов ред ако не собира до претходната, за да не се крши на половина. */
export const Sentences = ({ text }: { text: string }) =>
  text.split(/(?<=[.!?])\s+/).map((sentence) => <Fragment key={sentence}><span className="sentence">{sentence}</span> </Fragment>);
