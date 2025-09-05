from datetime import datetime
from sqlalchemy import (
    Column,
    Integer,
    String,
    Float,
    Text,
    DateTime,
    ForeignKey,
)
from sqlalchemy.orm import relationship, declarative_base

Base = declarative_base()

# -------------------------
# Receipt (scanned receipts)
# ------------------
#-------



class Receipt(Base):
    __tablename__ = "receipts"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, index=True)  # optional multi-user support
    uploaded_at = Column(DateTime, default=datetime.utcnow)
    store_name = Column(String(255), nullable=True)

    # relationships
    items = relationship("ReceiptItem", back_populates="receipt", cascade="all, delete-orphan")


class Users(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True, index=True)
    username = Column(String(50), unique=True, nullable=False)
    email = Column(String(100), unique=True, nullable=False)
    hashed_password = Column(String(255), nullable=False)
    created_at = Column(DateTime, default=datetime.utcnow)

# ------------------------------------
# ReceiptItem (items parsed from OCR)
# ------------------------------------
class ReceiptItem(Base):
    __tablename__ = "receipt_items"

    id = Column(Integer, primary_key=True, index=True)
    receipt_id = Column(Integer, ForeignKey("receipts.id"), nullable=False)
    name = Column(String(255), nullable=False)   # raw text from receipt
    quantity = Column(Float, default=1.0)
    unit = Column(String(50), nullable=True)     # e.g., kg, pcs, g

    # relationships
    receipt = relationship("Receipt", back_populates="items")


# -------------------------
# Recipe (suggested recipes)
# -------------------------
class Recipe(Base):
    __tablename__ = "recipes"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String(255), nullable=False)
    instructions = Column(Text, nullable=True)

    # relationships
    ingredients = relationship("RecipeIngredient", back_populates="recipe", cascade="all, delete-orphan")


# ------------------------------------------------
# RecipeIngredient (links recipe to needed items)
# ------------------------------------------------
class RecipeIngredient(Base):
    __tablename__ = "recipe_ingredients"

    id = Column(Integer, primary_key=True, index=True)
    recipe_id = Column(Integer, ForeignKey("recipes.id"), nullable=False)
    name = Column(String(255), nullable=False)   # normalized ingredient name
    quantity = Column(Float, default=1.0)
    unit = Column(String(50), nullable=True)

    # relationships
    recipe = relationship("Recipe", back_populates="ingredients")
