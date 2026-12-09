"use client";

import { useEffect } from "react";

/**
 * Prevents React DOM reconciliation crashes when browser auto-translation
 * (Google Translate / Edge Translate) wraps text nodes in <font> elements.
 */
export function GoogleTranslateDomGuard() {
  useEffect(() => {
    if (typeof Node === "undefined") return;
    const proto = Node.prototype;
    const origRemoveChild = proto.removeChild;
    const origInsertBefore = proto.insertBefore;

    proto.removeChild = function <T extends Node>(child: T): T {
      if (child && child.parentNode !== this) {
        return child;
      }
      return origRemoveChild.call(this, child) as T;
    };

    proto.insertBefore = function <T extends Node>(newNode: T, refNode: Node | null): T {
      if (refNode && refNode.parentNode !== this) {
        return newNode;
      }
      return origInsertBefore.call(this, newNode, refNode) as T;
    };

    return () => {
      proto.removeChild = origRemoveChild;
      proto.insertBefore = origInsertBefore;
    };
  }, []);

  return null;
}
