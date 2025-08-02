import style from "./Grid.module.css";

interface Grid {
  children: React.ReactNode;
}

export default function Grid({ children }: Grid) {
  return <ul className={style.list}>{children}</ul>;
}
