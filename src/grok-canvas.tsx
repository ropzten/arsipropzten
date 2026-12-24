import { useEffect, type ReactNode } from "react";

export {
  Fragment,
  useCallback,
  useEffect,
  useMemo,
  useReducer,
  useRef,
  useState,
} from "react";
export type {
  ChangeEvent,
  CSSProperties,
  FocusEvent,
  FormEvent,
  KeyboardEvent,
  MouseEvent,
  PointerEvent,
  ReactNode,
  RefObject,
  SyntheticEvent,
} from "react";

const HOME = import.meta.env.BASE_URL;

export function Page({
  title,
  children,
}: {
  title: string;
  summary?: string;
  width?: "column" | "wide" | "full";
  children?: ReactNode;
}) {
  useEffect(() => {
    document.title = title;
  }, [title]);

  return (
    <div className="canvas-page">
      <a className="arsip-back" href={HOME}>
        kembali ke beranda
      </a>
      {children}
    </div>
  );
}
