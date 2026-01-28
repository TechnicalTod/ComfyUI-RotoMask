"""
ComfyUI Roto MAsk - rotoscoping node for ComfyUI
"""

from .roto_node import RotoMaskNode

# Export web directory for frontend extension
WEB_DIRECTORY = "./web"

# Node class mappings for ComfyUI
NODE_CLASS_MAPPINGS = {"RotoMaskNode": RotoMaskNode}

# Display names in UI
NODE_DISPLAY_NAME_MAPPINGS = {"RotoMaskNode": "Roto Mask"}

# Version info
__version__ = "1.2.0"
