/**
 * Document-level event listeners for dragging outside canvas
 */

/**
 * Create document listener management functions
 * @param {Object} state - Editor state
 * @param {Function} handleDragMoveFn - Function to handle drag move
 * @returns {Object} Functions to attach/remove document listeners
 */
export function createDocumentListeners(state, handleDragMoveFn) {
    let documentMouseMoveHandler = null;
    let documentMouseUpHandler = null;

    function attachDocumentListeners() {
        if (documentMouseMoveHandler || documentMouseUpHandler) {
            // Already attached, skip
            return;
        }

        documentMouseMoveHandler = (e) => {
            handleDragMoveFn(e);
        };

        documentMouseUpHandler = (e) => {
            if (state.dragging) {
                state.dragging = false;
                state.dragStart = null;
                removeDocumentListeners();
            }
        };

        document.addEventListener("mousemove", documentMouseMoveHandler);
        document.addEventListener("mouseup", documentMouseUpHandler);
    }

    function removeDocumentListeners() {
        if (documentMouseMoveHandler) {
            document.removeEventListener("mousemove", documentMouseMoveHandler);
            documentMouseMoveHandler = null;
        }
        if (documentMouseUpHandler) {
            document.removeEventListener("mouseup", documentMouseUpHandler);
            documentMouseUpHandler = null;
        }
    }

    return {
        attachDocumentListeners,
        removeDocumentListeners
    };
}

