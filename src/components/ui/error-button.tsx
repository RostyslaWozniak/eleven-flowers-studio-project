"use client";
import { useTransition } from "react";
import LoadingButton from "../loading-button";
export function ErrorButton() {
  const [pending, startTransition] = useTransition();
  const handleClick = () =>
    startTransition(() => {
      throw new Error("Exception");
    });
  return (
    <LoadingButton loading={pending} type="button" onClick={handleClick}>
      Click me
    </LoadingButton>
  );
}
